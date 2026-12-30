// Google Ad Manager IDs. On localhost the site runs in preview mode: banner boxes
// are labelled placeholders and rewarded ads are simulated.
window.BFG_CONFIG = {
    networkId: '23390517171',
    // Enter each ad unit code from Inventory > Ad units. An empty entry shows no ad.
    gamUnits: {
        rewarded: 'finzonest.com_reward',
        interstitial: 'finzonest.com_inter',
        anchor: 'finzonest.com_anchor', // sticks to the bottom of the screen
        bfg_top: 'finzonest.com_d1',
        bfg_quiz_home: 'finzonest.com_d2',
        bfg_quiz_start: 'finzonest.com_d2',
        bfg_result: 'finzonest.com_d3',
        bfg_content: 'finzonest.com_d1',
    },
    gtmId: '',          // Google Tag Manager, e.g. 'GTM-XXXXXXX'
};
