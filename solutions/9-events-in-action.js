export default () => {
  // BEGIN

  // The main goal is to ensure that both user-created and application-managed tabsets
  // are compatible and only one is .active at any time.
  // To do so, we operate similarly but in a way that plays well with pre-existing structure.

  document.querySelectorAll('.nav.nav-tabs').forEach(navTabs => {
    // Use the live NodeList, to detect dynamically added tabs
    const tabSelector = '[data-bs-toggle="tab"]';

    // Helper to get tabs and panes for this navTabs
    const getTabs = () => Array.from(navTabs.querySelectorAll(tabSelector));

    // Try to find nearest .tab-content (right after or closest below/parent)
    let tabContent = null;
    let next = navTabs.nextElementSibling;
    while (next) {
      if (next.classList && next.classList.contains('tab-content')) {
        tabContent = next;
        break;
      }
      next = next.nextElementSibling;
    }
    // If not found, search up for a containing .tab-content (ancestor chains)
    if (!tabContent) {
      let parent = navTabs.parentElement;
      while (parent) {
        let cand = parent.querySelector('.tab-content');
        if (cand) {
          tabContent = cand;
          break;
        }
        parent = parent.parentElement;
      }
    }

    // Get ONLY tab-panes related to this navTabs (by ID mapping or direct child if possible)
    function getRelevantPanes() {
      let tabs = getTabs();
      if (tabContent) {
        return Array.from(tabContent.querySelectorAll('.tab-pane'));
      }
      // else: fallback for scattered tabs/app markup
      const paneIds = tabs.map(tab => {
        let id = tab.dataset.bsTarget || tab.getAttribute('data-bs-target');
        if (!id) return null;
        id = id.trim();
        if (id.startsWith('#')) id = id.slice(1);
        return id;
      }).filter(Boolean);
      return Array.from(document.querySelectorAll('.tab-pane')).filter(pane =>
        paneIds.includes(pane.id)
      );
    }

    // Set ARIA states
    function updateAria(tabs) {
      tabs.forEach(tab => {
        if (tab.classList.contains('active')) {
          tab.setAttribute('tabindex', '0');
          tab.setAttribute('aria-selected', 'true');
        } else {
          tab.setAttribute('tabindex', '-1');
          tab.setAttribute('aria-selected', 'false');
        }
      });
    }

    // Ensure only one tab is active, and update panes/aria accordingly
    function syncTabsAndPanes() {
      const tabs = getTabs();
      let activeTab = tabs.find(tab => tab.classList.contains('active'));
      if (!activeTab && tabs.length) {
        activeTab = tabs[0];
        activeTab.classList.add('active');
      }
      tabs.forEach(tab => {
        if (tab !== activeTab) tab.classList.remove('active');
      });
      updateAria(tabs);

      const relevantPanes = getRelevantPanes();
      // Find the pane that matches the activeTab
      let matchingPaneId = null;
      if (activeTab) {
        let id = activeTab.dataset.bsTarget || activeTab.getAttribute('data-bs-target');
        if (id) {
          id = id.trim();
          if (id.startsWith('#')) id = id.slice(1);
          matchingPaneId = id;
        }
      }
      relevantPanes.forEach(pane => {
        if (pane.id === matchingPaneId) {
          pane.classList.add('active');
        } else {
          pane.classList.remove('active');
        }
      });
    }

    // Initial sync (preserve app- or markup-set .active)
    syncTabsAndPanes();

    // Listen for clicks: activate tab and sync
    navTabs.addEventListener('click', e => {
      const tab = e.target.closest('[data-bs-toggle="tab"]');
      if (!tab || !navTabs.contains(tab)) return;
      e.preventDefault();
      if (tab.classList.contains('active')) return;
      getTabs().forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      syncTabsAndPanes();
    });

    // MutationObserver to resync after DOM changes
    const observer = new MutationObserver(() => {
      syncTabsAndPanes();
    });
    observer.observe(navTabs, { childList: true, subtree: true });
    if (tabContent) {
      observer.observe(tabContent, { childList: true, subtree: true });
    }
  });

  // END
};