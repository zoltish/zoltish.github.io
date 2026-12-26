// Everything the privacy policy and the deletion-request page know about each app lives here. Both
// pages render from it, so adding an app is adding an entry, and a change of processor is one edit.
//
// Text fields may contain inline HTML (links, <strong>); the pages insert them as such.

const UPDATED = '25 December 2026';
const AUTHOR = 'Zoltan Demant';
const CONTACT = 'info@progression.app';
const CONTACT_LINK = `<a href="mailto:${CONTACT}">${CONTACT}</a>`;

// A processor holds something on my behalf. `receives`/`why` go in the policy's table, `deletes`
// in the deletion page's table, and `fields` are what the user must supply so I can find their
// record. `{product}` is replaced with the app's paid product name.
const PROCESSORS = {
  revenuecat: {
    name: 'RevenueCat',
    policy: 'https://www.revenuecat.com/privacy',
    receives: 'Your purchase history and a random identifier for your installation that is not ' +
              'linked to your name, together with the app version, Android version, device model and language ' +
              'of the request, and the IP address it comes from. No name, no email, no account.',
    why: 'To know whether you have paid for {product}, and to restore that purchase on a new device.',
    basis: 'Purchase data is processed to perform the contract you enter into when you buy {product}, ' +
           'and is retained while the purchase remains valid and for as long as tax and accounting ' +
           'rules require.',
    deletes: {
      what: 'Your purchase record — a random identifier and the fact that a purchase was made or restored',
      who: 'RevenueCat, on my behalf',
      when: 'Deleted when you ask',
    },
    fields: [{
      key: 'order', label: 'Google Play order number',
      hint: 'Looks like GPA.1234-5678-9012-34567. Google emails it at the time of purchase, and it is ' +
            'listed under Payments & subscriptions in your Google account. Without it I cannot tell ' +
            'which purchase record is yours.',
    }],
    rights: 'the purchase record',
  },
  sentry: {
    name: 'Sentry',
    policy: 'https://sentry.io/privacy/',
    region: 'Sentry data is processed in the European Union.',
    receives: 'Crash and freeze reports: a stack trace, your device model, your Android version, and ' +
              'the {app} version. Personally identifiable information is switched off in the app\'s ' +
              'configuration, so no IP address, no device name, and nothing you have {made}.',
    why: 'To find out that the app broke, and where, so it can be fixed.',
    basis: 'Crash reports are processed under legitimate interest in keeping the app working, and are ' +
           'retained by Sentry for 90 days by default.',
    deletes: {
      what: 'Crash and freeze reports — a stack trace, device model, Android version, app version',
      who: 'Sentry, on my behalf, in the EU',
      when: 'Deleted automatically after 90 days, or sooner when you ask',
    },
    fields: [
      { key: 'device', label: 'Your device model', hint: 'For example "Pixel 8" or "Galaxy S24".' },
      { key: 'when', label: 'Roughly when it crashed', hint: 'A date, or "around mid-August". Reports ' +
        'carry no identifier that ties them to a person, so this is how I find the ones that are yours.' },
    ],
    rights: 'any crash reports',
  },
  crashlytics: {
    name: 'Firebase Crashlytics',
    policy: 'https://firebase.google.com/support/privacy',
    region: 'Crashlytics is run by Google, which may process its data in the United States and other ' +
            'countries.',
    receives: 'Crash reports, and reports of errors the app caught and recovered from: a stack trace, ' +
              'your device model, your Android version, the {app} version, and a random identifier ' +
              'Firebase creates for your installation. Each time you open the app, Firebase also ' +
              'receives a session event: the time, your device and app versions, and that ' +
              'identifier. No name, no email, no account, and nothing you have {made}.',
    why: 'To find out that the app broke, and where, so it can be fixed. Session events show how ' +
         'often it breaks.',
    basis: 'Crash reports are processed under legitimate interest in keeping the app working, and are ' +
           'retained by Crashlytics for 90 days.',
    deletes: {
      what: 'Crash and error reports, and session events — a stack trace, device model, Android ' +
            'version, app version, the time and an installation identifier',
      who: 'Google, on my behalf',
      when: 'Crash and error reports are deleted automatically after 90 days, or sooner when you ask. ' +
            'Google sets how long session events are kept',
    },
    fields: [
      { key: 'device', label: 'Your device model', hint: 'For example "Pixel 8" or "Galaxy S24".' },
      { key: 'when', label: 'Roughly when it crashed', hint: 'A date, or "around mid-August". Reports ' +
        'carry a random installation identifier but no name, so this is how I find the ones that are yours.' },
    ],
    rights: 'any crash reports',
  },
  firebase: {
    name: 'Google Firebase',
    policy: 'https://firebase.google.com/support/privacy',
    region: 'Your board is stored in Belgium, in Firebase\'s europe-west1 region. Sign-in and push ' +
            'messages run on Google\'s global systems, which may process data in the United States ' +
            'and other countries.',
    receives: 'Your board: the items you add, with their photos, checklists, dates and assignees, the ' +
              'board\'s name, and the name you give yourself. If you keep your board with Google, your ' +
              'Google name, email address and profile picture link. From the first launch, Google\'s ' +
              'push service gets a random identifier for your install and a push token for your phone. ' +
              'Nothing you add is sent before you sign in, unless you use the mic.',
    why: 'To store your board, keep two phones in step, restore your board on a new phone, and tell ' +
         'your partner about an item.',
    basis: 'Your board, account and push token are processed to provide the app you asked for. A ' +
           'photo is deleted 7 days after its item is done, and an invite code stops working after ' +
           '24 hours. Everything else stays until you delete it.',
    deletes: {
      what: 'Your board and account — your items, photos, name, push token, and the Google account ' +
            'details your board is kept with',
      who: 'Google, on my behalf',
      when: 'Delete account in Settings removes them at once. If you ask me, I delete them within ' +
            '30 days. Things you shared stay with your partner',
    },
    fields: [
      { key: 'email', label: 'The Google email your board is kept with', hint: 'This is how I find ' +
        'your board. It is the address shown under "Backed up" in Settings.' },
    ],
    rights: 'your board and your account',
  },
  lagomauth: {
    name: 'Firebase Authentication',
    policy: 'https://firebase.google.com/support/privacy',
    region: 'Firebase is run by Google, which may process its data in the United States and other ' +
            'countries.',
    receives: 'Your sign-in. Firebase creates a user identifier for you, either anonymously or with your ' +
              'Google account, and if you sign in with Google it also holds your Google account details.',
    why: 'To sign you in. The identifier is used to authenticate your requests to my server.',
    basis: 'Your sign-in is processed to provide the app you asked for, and is kept until you delete it.',
    deletes: {
      what: 'Your sign-in — a user identifier and, if you signed in with Google, your Google account details',
      who: 'Google, on my behalf',
      when: 'Deleted when you ask',
    },
    fields: [
      { key: 'email', label: 'The Google email you signed in with, if any', hint: 'This is how I find ' +
        'your sign-in. Leave it empty if you only ever used Lagom anonymously.' },
    ],
    rights: 'your sign-in',
  },
  gocardless: {
    name: 'GoCardless Bank Account Data',
    policy: 'https://gocardless.com/privacy/',
    receives: 'Your bank connection. You authorize it with your bank, and GoCardless provides your account ' +
              'details and transactions to the app through my server. My server passes this data on to ' +
              'your device and does not keep it.',
    why: 'To connect your bank accounts and bring in your transactions.',
    basis: 'Your bank connection is processed on the basis of your consent, which you give when you ' +
           'connect a bank, and to provide the app you asked for. Disconnecting a bank removes the ' +
           'connection from GoCardless.',
    deletes: {
      what: 'Your bank connection',
      who: 'GoCardless, on my behalf',
      when: 'Removed when you disconnect the bank in the app',
    },
    fields: [],
    rights: 'your bank connection',
  },
  anthropic: {
    name: 'Anthropic (Claude API)',
    policy: 'https://www.anthropic.com/legal/privacy',
    receives: 'If you use the AI features, the titles of new transactions, and whether money came in or went ' +
              'out, together with the names of your categories, sent through my server. No amounts, account ' +
              'numbers, balances, your name or any user identifier. My server does not keep the titles or the results.',
    why: 'To clean up each transaction title and suggest a category for it.',
    basis: 'Transaction titles are processed to provide the AI features you chose to use. If you stop ' +
           'using them, no transaction titles are sent to Anthropic.',
    deletes: {
      what: 'Transaction titles, whether money came in or went out, and category names sent to the AI features',
      who: 'Anthropic, on my behalf',
      when: 'Not linked to you, so I cannot find them. Ask Anthropic under its privacy policy',
    },
    fields: [],
    rights: 'any transaction titles sent to the AI features',
  },
  lagomrevenuecat: {
    name: 'Google Play and RevenueCat',
    policy: 'https://www.revenuecat.com/privacy',
    receives: 'Your purchase history and an app user identifier. Google Play handles the payment, and I ' +
              'do not receive your payment details.',
    why: 'To handle subscriptions and purchases of {product}.',
    basis: 'Purchase data is processed to perform the contract you enter into when you buy {product}, ' +
           'and is retained while the purchase remains valid and for as long as tax and accounting ' +
           'rules require.',
    deletes: {
      what: 'Your purchase record — an app user identifier and the fact that a purchase was made or restored',
      who: 'RevenueCat, on my behalf',
      when: 'Deleted when you ask',
    },
    fields: [{
      key: 'order', label: 'Google Play order number',
      hint: 'Looks like GPA.1234-5678-9012-34567. Google emails it at the time of purchase, and it is ' +
            'listed under Payments & subscriptions in your Google account. Without it I cannot tell ' +
            'which purchase record is yours.',
    }],
    rights: 'your purchase record',
  },
  googlecloud: {
    name: 'Google Cloud',
    policy: 'https://cloud.google.com/terms/cloud-privacy-notice',
    receives: 'Your requests to my server, which it hosts. The server authenticates every request and does ' +
              'not store your financial data.',
    why: 'To host my server.',
    basis: 'Requests are processed to provide the features you use.',
    deletes: {
      what: 'Requests to my server, which it does not keep as financial data',
      who: 'Google, on my behalf',
      when: 'Nothing financial is stored, so there is nothing to delete',
    },
    fields: [],
    rights: 'requests to my server',
  },
};

const RECIPIENTS = {
  metno: {
    name: 'MET Norway',
    policy: 'https://www.met.no/en/About-us/privacy',
    receives: 'Your approximate location — latitude and longitude rounded to two decimals, roughly a ' +
              'kilometre — with each request for a forecast. Like any internet request, it also carries ' +
              'your IP address, and a header naming {app}, its version and my GitHub profile. No name, ' +
              'no email, no account, and nothing from your calendar or health data.',
    why: 'To get the weather forecast for where you are, for the rain, wind and frost cards.',
    basis: 'The rounded location is sent to MET Norway, the Norwegian Meteorological Institute, on the ' +
           'basis of your consent, which you give by allowing the location permission. The request goes ' +
           'from your phone to MET Norway directly; I receive nothing from it and keep no copy. How long ' +
           'MET Norway keeps its request logs is set by its own privacy policy and its ' +
           '<a href="https://api.met.no/doc/TermsOfService">terms of service</a>.',
    rights: 'Requests about the location sent to MET Norway go to MET Norway under ' +
            '<a href="https://www.met.no/en/About-us/privacy">its privacy policy</a>. It went there ' +
            'directly from your phone, so I hold no copy.',
    deletes: 'Your rounded location, as part of the requests {app} made for a forecast. It went from ' +
             'your phone straight to MET Norway; I never received it, hold no copy, and have no way to ' +
             'delete it. Ask MET Norway, under <a href="https://www.met.no/en/About-us/privacy">its ' +
             'privacy policy</a>.',
  },
  googlespeech: {
    name: 'Google speech recognition',
    policy: 'https://policies.google.com/privacy',
    receives: 'What you say, from the moment you start the mic in the Add sheet until you stop it. ' +
              'The words come back as text. This is the same service as voice typing on the Google ' +
              'keyboard. {app} keeps no audio.',
    why: 'To turn what you say into the text of an item.',
    basis: 'Your voice is sent to Google on the basis of your consent, which you give by allowing the ' +
           'microphone permission and starting the mic. {app} never keeps the audio. How long Google ' +
           'keeps it is set by your Google account settings and Google\'s privacy policy.',
    rights: 'Requests about speech recognition go to Google, under ' +
            '<a href="https://policies.google.com/privacy">its privacy policy</a>. It went there ' +
            'directly from your phone, so I hold no copy.',
    deletes: 'What you said to the mic. It went from your phone straight to Google. I never received ' +
             'it, hold no copy, and have no way to delete it. Manage it from your Google account.',
  },
};

// The "Crash reports" section is the same in every app that has the Settings switch.
const crashReports = (name) => ({
  title: 'Crash reports',
  body: name + ' sends crash reports through Firebase Crashlytics. They are on by default, and ' +
        'the app does not ask you first. You can switch them off at any time with "Send crash ' +
        'reports" in Settings. They are sent under legitimate interest in keeping the app working. ' +
        'While they are on, Firebase also receives a session event each time you open the app. ' +
        'A report holds the error and your device model, never anything you enter in the app. ' +
        'If Google Play\'s age signals show that the account belongs to a minor, ' + name + ' keeps ' +
        'crash reports off and the switch stays off.',
});

const APPS = {
  ratio: {
    name: 'Ratio',
    id: 'app.ratio',
    is: 'an interval timer',
    terms: [{
      title: 'Training at your own risk',
      body: 'Ratio times the intervals you set. It does not know your health or fitness, and it does ' +
            'not tell you whether a workout is safe for you. You train at your own risk. If you have ' +
            'a medical condition, ask a doctor before you start a new kind of training.',
    }],
    thing: 'presets',          // plural: what the user creates
    made: 'built',             // past participle: what the user did to create it
    product: 'Premium',        // what Play sells inside the app
    processors: ['revenuecat', 'crashlytics'],
    lede: 'The timers you build stay on your device. Two things leave it — a record that you bought ' +
          'Premium, if you do, and a crash report, if the app breaks — and this policy explains both in full.',
    local: [
      'Your presets — the groups and intervals you build, their names, lengths, colours and repeat counts.',
      'The alert you give each interval — a vibration, a sound, both, or neither.',
      'Your settings, including the default alerts a new interval starts with.',
    ],
    sections: [{
      title: 'Android\'s own backup',
      body: 'Ratio allows Android to include its data in the device backup, if you have device backup ' +
            'switched on in your Android settings. That backup goes to your own Google account under ' +
            'Google\'s terms, not mine, and it is what restores your presets when you set up a new ' +
            'phone. You control it from Android\'s backup settings, and I never see it.',
    }, crashReports('Ratio')],
    notDo: [
      'No analytics or usage tracking. I do not know which presets you run or how often.',
      'No location access, no contacts, no photos, no microphone, no health or sensor data.',
    ],
    permissions: [
      ['Internet', 'to check your Premium purchase and to send a crash report.'],
      ['Notifications', 'to show the running timer as an ongoing notification.'],
      ['Foreground service', 'so a timer you started keeps counting, and keeps signalling each ' +
        'interval, while the screen is off or you are in another app.'],
      ['Vibrate', 'to buzz when an interval ends, if you chose that alert.'],
      ['Keep the device awake', 'so the timer is not paused by the device sleeping mid-workout.'],
    ],
    // Deletion page: how to get rid of on-device data yourself.
    deleteLede: 'Almost everything Ratio holds is held by nobody but you, so almost none of it needs ' +
                'a request. This page is honest about which is which.',
    deleteLocal: [
      ['One preset', 'delete it in the app. It is gone immediately.'],
      ['Everything', 'uninstall Ratio. Android removes the app\'s data with it.'],
      ['The device backup', 'if Android backed Ratio up to your Google account, that copy is managed ' +
        'from your Google account\'s backup settings. I have no access to it.'],
    ],
  },
  tideline: {
    name: 'Tideline',
    id: 'com.tideline',
    is: 'a symptom diary',
    terms: [{
      title: 'Not medical advice',
      body: 'Tideline records what you enter and summarises it. It does not diagnose, treat or ' +
            'predict anything, and the premium report is a summary of your own entries, not a ' +
            'medical assessment. Talk to a doctor about your symptoms. In an emergency, call 112 or ' +
            'your local emergency number.',
    }],
    thing: 'check-ins',
    made: 'logged',
    product: 'the premium report',
    processors: ['revenuecat', 'crashlytics'],
    lede: 'The symptoms you log are the most sensitive thing this app holds. They stay on your device, ' +
          'and in the Android backup in your own Google account if you have that switched on. They never ' +
          'reach me. This policy explains that in full, and is honest about the two things I do receive.',
    localIntro: '<p>Everything you create in Tideline is stored on your device and is never transmitted to me ' +
                'or to anyone working for me. Android can copy it to your own Google account or to your new ' +
                'phone, as described under &ldquo;Android\'s own backup&rdquo;. That includes:</p>',
    local: [
      'Your check-ins — what you logged, the date, the 1–10 severity, and any note you wrote.',
      'The check-in types you create, including their names and colors.',
      'Your settings, including your reminder time and week start.',
    ],
    sections: [{
      title: 'Android\'s own backup',
      body: 'Tideline allows Android to include its data in the device backup, if you have device backup ' +
            'switched on in your Android settings. That covers your check-ins with their notes, your ' +
            'check-in types and your settings. The backup goes to your own Google account under Google\'s ' +
            'terms, not mine, and it is what brings your history back on a new phone. Android copies the ' +
            'same data when you move straight from one phone to another. You control the backup from ' +
            'Android\'s backup settings, and I never see it.',
    }, {
      title: 'Backups you make yourself',
      body: 'Tideline can save a copy of everything you have logged to a file. That file is written ' +
            'wherever you choose to put it, and from that point it is in your hands — if you place it ' +
            'in a cloud folder, it goes to that cloud provider under their terms, not mine. Restoring ' +
            'reads a file back in and never deletes what is already there.',
    }, crashReports('Tideline'), {
      title: 'The doctor\'s report',
      body: 'The report is generated on your device from your own check-ins and is shared only if and ' +
            'when you choose to share it. It is not uploaded anywhere.',
    }],
    notDo: [
      'No analytics or usage tracking. I do not know which screens you open or what you log.',
      'No location access, no contacts, no photos, no microphone.',
    ],
    permissions: [
      ['Internet', 'to check your purchase and to send a crash report.'],
      ['Notifications', 'to show the daily reminder, if you switch it on.'],
      ['Run at startup', 'so a reminder you have set survives a restart.'],
    ],
    trailing: [{
      title: 'Not medical advice',
      body: 'Tideline records what you tell it. It does not diagnose, treat, or advise, and nothing in ' +
            'it is a substitute for a qualified clinician.',
    }],
    rightsLocal: 'Your check-ins need no request: deleting one in the app deletes it from your phone, and ' +
                 'uninstalling Tideline removes them all from it. If you have device backup switched on, a copy ' +
                 'can stay in your Google account. That copy is yours to manage there.',
    deleteIntro: 'Everything you create in Tideline lives on your own device, and in your own Android backup if ' +
                 'you have it switched on. It is never sent to me. There is no account and no copy on a ' +
                 'server of mine, so there is nothing for me to delete and no request to make.',
    deleteLede: 'Most of what Tideline holds is not held by anyone but you, so most of it needs no ' +
                'request at all. This page is honest about which is which.',
    deleteLocal: [
      ['One entry', 'open it in the app and delete it. It is gone from your phone immediately.'],
      ['Everything on this phone', 'uninstall Tideline. Android removes the app\'s data with it.'],
      ['The device backup', 'if Android backed Tideline up to your Google account, that copy is managed ' +
        'from your Google account\'s backup settings. I have no access to it.'],
      ['A backup file you made', 'that file is wherever you put it. Delete it the way you would ' +
        'delete any other file; I have no copy and no way to reach it.'],
    ],
  },
  glimt: {
    name: 'Glimt',
    id: 'app.glimt',
    is: 'a home-screen widget that shows one useful thing at a time',
    terms: [{
      title: 'What the widget shows',
      body: 'Glimt shows information from your calendar, your Health Connect data and a public weather ' +
            'service. That information can be late, incomplete or wrong. Do not rely on the widget ' +
            'for decisions about safety, health or travel.',
    }],
    thing: 'readings and settings',
    made: 'saved',
    product: 'Pro',
    processors: ['revenuecat'],
    recipients: ['metno'],
    lede: 'Glimt reads your calendar, your approximate location and your Health Connect data to decide ' +
          'what the widget shows. It is read and kept on your device, and Android can back up past weather ' +
          'and its approximate location to your own Google account. Two things go to someone else — a ' +
          'rounded location, sent to a public weather service to get a forecast, and a record that you ' +
          'bought Pro, held by the service that handles the purchase — and this policy explains both in full.',
    localIntro: '<p>Glimt reads data that already lives on your device to choose what the widget shows. ' +
                'None of it is transmitted to me, and apart from the rounded location described under ' +
                '&ldquo;What does leave your device&rdquo; and what Android itself copies, described under ' +
                '&ldquo;Android\'s own backup&rdquo;, none of it is transmitted to anyone else. ' +
                'Health Connect data is read only if you have bought Pro. Here is what it reads, and ' +
                'what it keeps:</p>',
    local: [
      'Calendar events — read live from your device\'s calendar each time the widget updates, for events ' +
        'from one hour ago to the end of tomorrow. The title, times, location and description are read; ' +
        'the location and description are used only to spot a Meet, Zoom or Teams link and a place name. ' +
        'Events are not copied into Glimt\'s own storage, but the title of an event the widget shows ' +
        'appears in the decision log below.',
      'Your next alarm — read from Android when the widget updates, to work out a bedtime. Not stored.',
      'Health Connect data — sleep sessions (start, end, time asleep), exercise sessions (start, end ' +
        'and a category such as run, walk or swim), step counts (a total for each hour), resting heart ' +
        'rate and heart rate variability. These ' +
        'are copied from Health Connect into Glimt\'s own storage on your device for the last 15 days, ' +
        'so the widget can draw without asking Health Connect each time, and are replaced at each sync. ' +
        'Glimt only reads from Health Connect; it never writes to it.',
      'Your approximate location — latitude and longitude rounded to two decimals, roughly a kilometre ' +
        '— saved so the forecast can be refreshed without asking for your location each time.',
      'The weather forecast — hourly temperature, precipitation and gusts for the coming days, as ' +
        'received from MET Norway, with the time it was fetched. Replaced at each refresh.',
      'The decision log — for each widget update, the time, which card was shown and why, the headline ' +
        'and second line as displayed, and the cards that were considered. Those lines can contain what ' +
        'the card says: the title of a calendar event, how long you slept, a workout and its length, ' +
        'your step count, or your resting heart rate. When an update fails, a short technical ' +
        'description of the error is logged the same way. Entries older than 7 days are deleted, and ' +
        'the latest 50 are listed on Glimt\'s settings screen.',
      'Your settings — the gym keyword you type, if any, and which calendars you have switched off.',
      'Whether you have bought Pro — a yes or no, copied from the purchase service each time Glimt asks it, ' +
        'so the widget can work without a network connection.',
    ],
    localOutro: '<p>There is no account, no sign-up and no sync. I cannot see any of this, and there is no ' +
                'server of mine holding it.</p>',
    sections: [{
      title: 'Android\'s own backup',
      body: 'If you have device backup switched on in your Android settings, Android copies a small part of ' +
            'Glimt\'s data to your own Google account: the past weather Glimt has recorded, the approximate ' +
            'location it is for, and a random code that tells Glimt when a copy came from another phone. ' +
            'Your settings, the copied Health Connect data and the decision log are left out, so after a ' +
            'restore from your Google account you set Glimt up again. That backup is held under Google\'s ' +
            'terms, not mine. When you move straight from one phone to another, Android copies ' +
            'everything on the list above to your new phone, the Health Connect data and the decision ' +
            'log included. You control both from Android\'s settings, and I never see either.',
    }, {
      title: 'Health Connect data',
      body: 'Glimt asks Health Connect for read access to sleep, exercise, steps, resting heart rate and heart ' +
            'rate variability, and, if you allow it, to read in the background so the widget stays ' +
            'current without you opening the app. It uses that data for one purpose: to show you the ' +
            'sleep, workout, steps and heart rate cards on your own widget. It stays on your device, and is ' +
            'left out of the backup to your Google account. The one exception is a move to a new phone, when ' +
            'Android can copy it straight to that phone. It is not shared with anyone, not sold, ' +
            'not used for advertising, ' +
            'including interest-based advertising, not disclosed to data brokers, and not used to ' +
            'assess credit or for lending. Glimt\'s use of Health Connect data follows Google Play\'s ' +
            'User Data policy and its additional requirements for Health Connect. Reading Health Connect ' +
            'is part of Glimt Pro, a one-time purchase: until you have bought it Glimt does not ask for ' +
            'those permissions, and if the purchase is refunded or no longer valid Glimt stops reading ' +
            'Health Connect and deletes the readings it had copied.',
    }, {
      title: 'Location and weather',
      body: 'Glimt asks only for approximate location, never precise location, and never reads it in ' +
            'the background. It reads your position when you open the app, rounds it to two decimals ' +
            'and saves it. Roughly every 90 minutes while a widget is on your home screen, and when ' +
            'you open the app, Glimt asks MET Norway, the Norwegian Meteorological Institute, for the ' +
            'forecast at that saved position. The saved position, not a fresh reading, is what those ' +
            'in-between refreshes use.',
    }, {
      title: 'Buying Pro',
      body: 'Pro is a one-time purchase made through Google Play, and I never see the payment ' +
            'details. Glimt uses RevenueCat to check and restore it. Glimt starts RevenueCat only when you open ' +
            'its settings screen, and then asks it whether you have bought Pro and what it costs; it also ' +
            'contacts RevenueCat when you buy or restore. The widget and the background updates that keep ' +
            'it current do not start it. Glimt turns off RevenueCat\'s optional diagnostics and its collection ' +
            'of device identifiers, so no advertising identifier is read.',
    }, {
      title: 'Withdrawing access',
      body: 'Revoking a permission stops Glimt using that data, and Glimt then deletes what it had stored ' +
            'from it. Calendar events are read live, so reading stops at once. Stored sleep, workout, step or ' +
            'heart rate readings are deleted the next time Glimt syncs with Health Connect, which ' +
            'includes the next time you open it. The saved location and the cached forecast are deleted ' +
            'at the next weather refresh, within about 90 minutes while a widget is on your home screen ' +
            'and sooner when you open Glimt, and no more forecasts are requested. The exception is the ' +
            'decision log, which keeps past headlines for up to 7 days; clearing Glimt\'s storage or ' +
            'uninstalling it removes them at once — see ' +
            '<a href="../delete-data/?app=glimt">Requesting deletion of your data</a>.',
    }],
    notDo: [
      'No analytics, no usage tracking and no crash reporting. If the app breaks, a short technical ' +
        'note stays in the decision log on your device and is not sent anywhere.',
      'No contacts, no photos, no microphone, no camera, and no precise or background location.',
      'No Health Connect data is shared, backed up to your Google account, sold, or used for advertising.',
    ],
    permissions: [
      ['Internet and network state', 'to fetch the weather forecast from MET Norway, and to check, buy or ' +
        'restore Pro.'],
      ['Billing', 'to buy Pro through Google Play.'],
      ['Approximate location', 'to choose which forecast to ask for. Never precise, and never in the background.'],
      ['Read calendar', 'to show your next event and how busy your day is. Glimt cannot add, change or ' +
        'delete events.'],
      ['Read Health Connect sleep, exercise, steps, resting heart rate and heart rate variability', 'to show ' +
        'last night\'s sleep, workouts, today\'s steps against your usual count by that time, and resting ' +
        'heart rate on the widget.'],
      ['Read Health Connect data in the background', 'so the widget stays current without you opening ' +
        'Glimt. Optional; without it, Glimt updates health data when you open it.'],
      ['Run at startup', 'so the widget is redrawn after the phone restarts.'],
    ],
    trailing: [{
      title: 'Not medical advice',
      body: 'Glimt shows figures it reads from Health Connect. It does not diagnose, treat, or advise, and ' +
            'nothing in it is a substitute for a qualified clinician.',
    }],
    rightsLocal: 'Nothing Glimt holds on your device needs a request: uninstalling it, or clearing its ' +
                 'storage in Android\'s settings, removes everything it stores on the phone. A device backup copy ' +
                 'is yours to manage in your Google account. Only the purchase record at ' +
                 'RevenueCat can be deleted on request.',
    deleteLede: 'Glimt keeps what it reads on your device and sends none of it to me, so none of it needs a ' +
                'request. This page is honest about which is which: the purchase record at RevenueCat is ' +
                'the one thing I can delete on request, and the rounded location went to MET Norway.',
    deleteHeading: 'What Glimt holds — delete it yourself, right now',
    deleteIntro: 'Everything Glimt stores itself lives on your own device, with past weather and its ' +
                 'approximate location also in your own Android backup if you have it switched on. ' +
                 'None of it is sent to me. There ' +
                 'is no account and no server copy of it, so there is nothing for me to delete and no ' +
                 'request to make for this part.',
    deleteLocal: [
      ['Everything on this phone', 'uninstall Glimt. Android removes the app\'s data with it.'],
      ['The device backup', 'if Android backed Glimt up to your Google account, that copy is managed ' +
        'from your Google account\'s backup settings. I have no access to it.'],
      ['Everything, keeping the app', 'in Android\'s settings open Apps, then Glimt, then Storage, and ' +
        'choose Clear storage. That removes the saved location, the forecast, the copied Health Connect ' +
        'readings, the decision log and your settings.'],
      ['The original data', 'Glimt only reads your calendar and Health Connect. Events and health ' +
        'records stay in those apps; delete them there. Revoking Glimt\'s permissions makes it ' +
        'delete what it copied from that data the next time it refreshes or syncs, apart from the ' +
        'decision log, which keeps up to 7 days of headlines. Clear its storage or uninstall it to ' +
        'remove everything at once.'],
    ],
  },
  skata: {
    name: 'Skata',
    id: 'com.skata',
    is: 'one shared board for two',
    terms: [{
      title: 'What you add to a shared board',
      body: 'Everything you add to a board is visible to the person you share it with. You are ' +
            'responsible for what you add. Do not add anything unlawful, or anything you have no right ' +
            'to share. I may remove content or close an account that breaks this.',
    }],
    thing: 'items',
    made: 'added',
    account: true,
    product: 'Skata Pro',
    processors: ['firebase', 'crashlytics', 'revenuecat'],
    recipients: ['googlespeech'],
    lede: 'Used alone, Skata keeps what you add on your phone. Once you sign in with Google, it stores ' +
          'your board on a server, because that is what lets two phones share a board and what brings ' +
          'a board back on a new phone. This policy explains what is stored, who can see it, and how ' +
          'to delete it.',
    localIntro: '<p>Until you sign in with Google, everything you add stays on your phone. After that, ' +
                'your board lives on the server, as described below. These things always stay on your ' +
                'phone alone:</p>',
    local: [
      'Your settings, such as the look you picked.',
      'The reminders set on your phone, and an offline copy of your board.',
    ],
    localOutro: '<p>If you have device backup switched on in your Android settings, Android also backs ' +
                'up a board you never kept with Google: its items, its photos and the board itself. That ' +
                'backup goes to your own Google account under Google\'s terms, not mine, and it is what ' +
                'brings the board back on a new phone. You control it from Android\'s backup settings, ' +
                'and I never see it.</p>',
    sections: [{
      title: 'Your account',
      body: 'You do not need to sign up to use Skata alone. A solo board, its items and its photos ' +
            'stay on your phone and nothing is sent to the server. To share a board, you sign in with ' +
            'Google. Only then does your board, with its items and photos, move to the server under ' +
            'your Google account, so you can sign in on a new phone and get it back.',
    }, {
      title: 'Who can see your board',
      body: 'Your partner sees everything on a shared board, and your name. Items you mark as private ' +
            'are stored apart from the board, and your partner\'s phone cannot read them. When an ' +
            'item is urgent or assigned to your partner, its text goes through Google\'s push ' +
            'service to their phone. Your data is encrypted in transit and at rest, but it is not ' +
            'end-to-end encrypted. As the developer, I have technical access to it.',
    }, {
      title: 'Skata Pro',
      body: 'RevenueCat checks your Skata Pro purchase under the random identifier Skata uses for your ' +
            'board, not one for your installation, so Pro follows your board to a new phone. It gets ' +
            'no name and no email.',
    }],
    leaveIntro: 'A crash report, if the app breaks, and a record of a Skata Pro purchase, if you buy it, ' +
                'go to providers acting on my behalf whether or not you sign in. Once you sign in with ' +
                'Google, everything you add to Skata goes to a provider too. Unlike my other apps, this ' +
                'includes what you have added.',
    recipientsIntro: 'One more thing goes from your phone directly to Google, if you use the mic, ' +
                     'rather than through me or anyone working for me.',
    notDo: [
      'No analytics or usage tracking.',
      'No location access and no contacts. Skata only sees a photo you pick or share to it.',
    ],
    permissions: [
      ['Internet', 'to store your board and keep it in step with your partner\'s phone, to check your ' +
        'Skata Pro purchase, and to send a crash report.'],
      ['Notifications', 'to show reminders and your partner\'s urgent items.'],
      ['Microphone', 'to turn what you say into an item, only while the mic in the Add sheet is on.'],
      ['Run at startup', 'to set your reminders again after your phone restarts.'],
    ],
    rightsLocal: 'If you never signed in with Google, your board is only on your phone and in your own ' +
                 'device backup. Uninstalling Skata deletes it from the phone. After sign-in, deleting ' +
                 'an item in the app deletes it from the server, and Delete account in Settings removes your account and everything you hold. ' +
                 'Uninstalling Skata does not delete anything from the server.',
    children: 'Skata is not directed at children under 13.',
    deleteLede: 'Once you sign in with Google, Skata stores your board on a server, so this page matters ' +
                'more than it does for my other apps. You can do almost all of this yourself, in the app.',
    deleteHeading: 'Your items and account — delete them yourself, right now',
    deleteIntro: 'If you signed in with Google, do this before you uninstall. Uninstalling Skata does not ' +
                 'delete anything from the server. If you never signed in, your board was never sent ' +
                 'to the server. Uninstalling deletes it from the phone, and a device backup copy is ' +
                 'yours to manage.',
    deleteLocal: [
      ['One item', 'delete it in the app. It is gone from the server at once, for both of you.'],
      ['A board you share', 'choose Leave board in Settings. Things you shared stay with your partner.'],
      ['Your account and everything you hold', 'choose Delete account in Settings. You confirm with ' +
        'Google first. It appears once you have signed in with Google.'],
      ['A board you never kept with Google', 'uninstall Skata. It lives only on your phone and its ' +
        'backup, so there is nothing on the server to delete.'],
      ['The device backup', 'if Android backed Skata up to your Google account, that copy is managed ' +
        'from your Google account\'s backup settings. I have no access to it.'],
    ],
    requestWhy: 'Use this if you can no longer open the app and your board was kept with Google. ' +
                'Your Google email is how I find it. Fill this in and the text it produces is ' +
                'everything I need.',
  },
  lagom: {
    name: 'Lagom',
    id: 'coin.io',
    is: 'a personal-finance tracker',
    thing: 'accounts, transactions and categories',
    made: 'entered',
    product: 'Premium',
    account: true,
    processors: ['lagomauth', 'gocardless', 'anthropic', 'lagomrevenuecat', 'googlecloud', 'crashlytics'],
    lede: 'Your accounts, transactions, categories and settings stay on your device. Data leaves it only ' +
          'when a feature you use needs one of the services listed below, and this policy explains each.',
    localIntro: '<p>Your accounts, transactions, categories and settings are stored locally on your ' +
                'device in an SQL database. I do not store this information on my servers.</p>',
    local: [
      'Your accounts, transactions and categories.',
      'Your settings.',
    ],
    localOutro: '<p>You can access, edit and delete all of it in the app.</p>',
    leaveIntro: 'Data leaves your device only when a feature you use needs one of these services. Only ' +
                'the data needed for that feature is sent. I do not sell your information, and data ' +
                'is encrypted in transit between the app, my server and these services.',
    sections: [{
      title: 'Sign-in',
      body: 'The app signs you in through Firebase Authentication, either anonymously or with your ' +
            'Google account. Firebase gives me a user identifier, and, if you sign in with Google, your ' +
            'Google account details. I use the identifier to authenticate requests to my server.',
    }, {
      title: 'Bank connections',
      body: 'If you connect a bank account, the connection is made through GoCardless Bank Account Data. ' +
            'You authorize the connection with your bank, and GoCardless provides your account details ' +
            'and transactions to the app through my server. My server passes this data on to your ' +
            'device and does not keep it.',
    }, {
      title: 'AI features',
      body: 'If you use the AI features, the app sends the titles of new transactions, and whether ' +
            'money came in or went out, together with the names of your categories, through my server to ' +
            'Anthropic\'s Claude API. Claude returns a cleaned-up title and a suggested category for each ' +
            'transaction. Claude does not receive amounts, account numbers, balances, your name or any ' +
            'user identifier, and my server does not keep the titles or the results. If you stop ' +
            'using the AI features, no transaction titles are sent to Anthropic.',
    }, {
      title: 'Purchases',
      body: 'Subscriptions are purchased through Google Play and managed with RevenueCat, which receive ' +
            'your purchase history and an app user identifier. I do not receive your payment details.',
    }, {
      title: 'Security',
      body: 'Data is encrypted in transit between the app, my server and third-party services. My ' +
            'server authenticates every request and does not store your financial data.',
    }],
    notDo: [
      'No analytics or usage tracking.',
    ],
    permissions: [
      ['Internet', 'to sign you in, connect your bank, use the AI features, check your purchases and send a crash report.'],
      ['Notifications', 'to show alerts from the app.'],
    ],
    rightsLocal: 'You can access, edit and delete the data stored on your device. You can disconnect a ' +
                 'bank connection, which removes the connection from GoCardless. You can stop using the ' +
                 'AI features, in which case no transaction titles are sent to Anthropic. Uninstalling ' +
                 'Lagom removes the data on your device.',
    trailing: [crashReports('Lagom')],
    deleteLede: 'Your accounts, transactions and categories live on your own device, so most of what ' +
                'Lagom holds needs no request. This page is honest about which is which.',
    deleteLocal: [
      ['Your accounts, transactions and categories', 'delete them in the app. They are gone immediately.'],
      ['A bank connection', 'disconnect it in the app. That removes the connection from GoCardless.'],
      ['Everything on your device', 'uninstall Lagom. Android removes the app\'s data with it.'],
    ],
    terms: [{
      title: 'Not financial advice',
      body: 'Lagom shows your own figures. It does not give financial, tax or investment advice. ' +
            'Synced figures can be late or incomplete, and categories suggested by AI can be wrong. ' +
            'Check important numbers with your bank.',
    }, {
      title: 'Bank sync',
      body: 'Bank sync is provided by GoCardless, under its own terms, when you choose to link a bank. ' +
            'The link only reads your accounts. It cannot move money. You can remove a linked bank in ' +
            'the app at any time.',
    }],
  },
};

const POLICIES = Object.fromEntries(Object.entries(APPS).filter(([, a]) => a.local));

// Fill {app}, {product}, {made} in processor text for one app.
function fill(text, app) {
  return text.replace(/\{app\}/g, app.name).replace(/\{product\}/g, app.product).replace(/\{made\}/g, app.made);
}


// Words for a count: "One thing", "Two things", "Both".
const COUNT = ['No', 'One', 'Two', 'Three', 'Four'];
