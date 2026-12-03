import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AddUserResponseSchema,
  AllowanceSchema,
  ChorelistSchema,
  InlineResponse2011Schema,
  InlineResponse201Schema,
  InlineResponse202Schema,
  SuccessSchema,
  UserlistSchema,
  WishlistSchema,
  _201ShareSchema,
} from './components'

export const contract = {
  postAppkey: oc
    .route({
      method: 'POST',
      path: '/appkey',
      tags: ['authentication'],
      summary: 'Request app key',
      description: 'Request a new app key by passing username and password for app account',
      deprecated: true,
      successStatus: 201,
      successDescription: 'app key created',
    })
    .input(
      type({
        username: type('string'),
        password: type('string'),
        supportsYubikey: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(InlineResponse201Schema),
  putAppkey: oc
    .route({
      method: 'PUT',
      path: '/appkey',
      tags: ['authentication'],
      summary: 'Deactivate app key',
      description: 'Pass your app key to deactivate the key',
      deprecated: true,
      successStatus: 202,
      successDescription: 'App key deactivated',
    })
    .input(type({ app_key: type('string') }))
    .output(InlineResponse202Schema),
  patchAppkey: oc
    .route({
      method: 'PATCH',
      path: '/appkey',
      tags: ['authentication'],
      summary: 'Compromise app key',
      description:
        'Pass an app key to mark it as compromised. This may be submitted by the app owner or a concerned party that has optained the compromised app key.',
      deprecated: true,
      successStatus: 202,
      successDescription: 'App key deactivated',
    })
    .input(type({ app_key: type('string'), 'comments?': type('string') }))
    .output(InlineResponse202Schema),
  postAuthenticationAppkey: oc
    .route({
      method: 'POST',
      path: '/authentication/appkey',
      tags: ['authentication'],
      summary: 'Request app key',
      description: 'Request a new app key by passing username and password for app account',
      successStatus: 201,
      successDescription: 'app key created',
    })
    .input(
      type({
        username: type('string'),
        password: type('string'),
        supportsYubikey: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(InlineResponse201Schema),
  putAuthenticationAppkey: oc
    .route({
      method: 'PUT',
      path: '/authentication/appkey',
      tags: ['authentication'],
      summary: 'Deactivate app key',
      description: 'Pass your app key to deactivate the key',
      successStatus: 202,
      successDescription: 'App key deactivated',
    })
    .input(type({ app_key: type('string') }))
    .output(InlineResponse202Schema),
  patchAuthenticationAppkey: oc
    .route({
      method: 'PATCH',
      path: '/authentication/appkey',
      tags: ['authentication'],
      summary: 'Compromise app key',
      description:
        'Pass an app key to mark it as compromised. This may be submitted by the app owner or a concerned party that has optained the compromised app key.',
      successStatus: 202,
      successDescription: 'App key deactivated',
    })
    .input(type({ app_key: type('string'), 'comments?': type('string') }))
    .output(InlineResponse202Schema),
  getAuthenticationAuthkey: oc
    .route({
      method: 'GET',
      path: '/authentication/authkey',
      tags: ['authentication'],
      summary: 'Request auth key for user (login user)',
      description:
        'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
      successDescription: 'User Authenticated Sucessfully',
    })
    .input(
      type({
        username: type('string'),
        password: type('string'),
        'otp?': type('string'),
        'deviceName?': type('string'),
        'identifierForVendor?': type('string'),
      }),
    )
    .output(InlineResponse2011Schema),
  postAuthenticationAuthkey: oc
    .route({
      method: 'POST',
      path: '/authentication/authkey',
      tags: ['authentication'],
      summary: 'Request auth key for user (login user)',
      description:
        'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
      successDescription: 'User Authenticated Sucessfully',
    })
    .input(type({ username: type('string'), password: type('string'), 'otp?': type('string') }))
    .output(InlineResponse2011Schema),
  putAuthenticationAuthkey: oc
    .route({
      method: 'PUT',
      path: '/authentication/authkey',
      tags: ['authentication'],
      summary: 'Deactivate auth key (logout)',
      description: 'Deactivate auth key for user logging them out of your application',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ auth_key: type('string') }))
    .output(InlineResponse202Schema),
  patchAuthenticationAuthkey: oc
    .route({
      method: 'PATCH',
      path: '/authentication/authkey',
      tags: ['authentication'],
      summary: 'Compromise auth key',
      description: 'Mark user auth key as compromised',
      successStatus: 202,
      successDescription: 'Auth key marked as compromised and locked',
    })
    .input(type({ auth_key: type('string'), 'comments?': type('string') }))
    .output(InlineResponse202Schema),
  getAuthenticationVerifyotp: oc
    .route({
      method: 'GET',
      path: '/authentication/verifyotp',
      tags: ['authentication'],
      summary: 'Verifies YubiKey OTP for authenticated user',
      description: 'Verifies YubiKey OTP for authenticated user',
      successDescription: 'User Authenticated Sucessfully',
    })
    .input(type({ otp: type('string') })),
  getAuthkey: oc
    .route({
      method: 'GET',
      path: '/authkey',
      tags: ['authentication'],
      summary: 'Request auth key for user (login user)',
      description:
        'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
      deprecated: true,
      successDescription: 'User Authenticated Sucessfully',
    })
    .input(type({ username: type('string'), password: type('string'), 'otp?': type('string') }))
    .output(InlineResponse2011Schema),
  postAuthkey: oc
    .route({
      method: 'POST',
      path: '/authkey',
      tags: ['authentication'],
      summary: 'Request auth key for user (login user)',
      description:
        'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
      deprecated: true,
      successDescription: 'User Authenticated Sucessfully',
    })
    .input(type({ username: type('string'), password: type('string'), 'otp?': type('string') }))
    .output(InlineResponse2011Schema),
  putAuthkey: oc
    .route({
      method: 'PUT',
      path: '/authkey',
      tags: ['authentication'],
      summary: 'Deactivate auth key (logout)',
      description: 'Deactivate auth key for user logging them out of your application',
      deprecated: true,
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ auth_key: type('string') }))
    .output(InlineResponse202Schema),
  patchAuthkey: oc
    .route({
      method: 'PATCH',
      path: '/authkey',
      tags: ['authentication'],
      summary: 'Compromise auth key',
      description: 'Mark user auth key as compromised',
      deprecated: true,
      successStatus: 202,
      successDescription: 'Auth key marked as compromised and locked',
    })
    .input(type({ auth_key: type('string'), 'comments?': type('string') }))
    .output(InlineResponse202Schema),
  getKkidAllowance: oc
    .route({
      method: 'GET',
      path: '/kkid/allowance',
      tags: ['KKid'],
      summary: 'returns allowance balance and allowance transactions',
      description:
        'By passing in the appropriate options, you can view allowance balance and allowance transactions for a given user provided that they are within the masterID account of the authenticated user.\n',
      successDescription: 'search results matching criteria',
    })
    .input(
      type({
        kidUserId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transactionDays?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AllowanceSchema),
  postKkidAllowance: oc
    .route({
      method: 'POST',
      path: '/kkid/allowance',
      tags: ['KKid'],
      summary: 'adds new allowance transaction to kidUserID',
      description:
        'By passing in the appropriate options, you can add an allowance transaction to a given user.\n',
      successDescription: 'search results matching criteria',
    })
    .input(
      type({
        kidUserId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        description: type('string'),
        transactionType: type("'Add' | 'Subtract'").describe(
          'Sort order:\n * `Add` - Add Allowance\n * `Subtract` - Subtract Allowance\n',
        ),
      }),
    )
    .output(SuccessSchema),
  postKkidApns: oc
    .route({
      method: 'POST',
      path: '/kkid/apns',
      tags: ['KKid'],
      summary: 'subscribes/unsubscribes/registers for apns push notifications',
      successDescription: 'search results matching criteria',
    })
    .input(
      type({
        kidUserId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        tool: type("'register' | 'subscribe' | 'unsubscribe' | 'send'"),
        'token?': type('string'),
        'devicename?': type('string'),
        'title?': type('string'),
        'message?': type('string'),
        'badge?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sound?': type('string'),
        'section?': type(
          "'Chores' | 'Chores-New' | 'Chores-Reminders' | 'Allowance' | 'Allowance-New' | 'WishList'",
        ),
        'priority?': type("'passive' | 'active' | 'time-sensitive' | 'critical'"),
      }),
    )
    .output(SuccessSchema),
  getKkidChorelist: oc
    .route({
      method: 'GET',
      path: '/kkid/chorelist',
      tags: ['KKid'],
      summary: 'returns list of chores for given user',
      description:
        "By passing in the appropriate options, you can search for\nchores assigned to a given user within the authenticated user's master account\n",
      successDescription: 'search results matching criteria',
    })
    .input(
      type({
        'kidUsername?': type('string'),
        'day?': type(
          "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Weekly'",
        ),
        'status?': type('string'),
        'blockDash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'optional?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'canSteal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCalendar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ChorelistSchema),
  postKkidChorelist: oc
    .route({
      method: 'POST',
      path: '/kkid/chorelist',
      tags: ['KKid'],
      summary: 'adds chore for given user',
      description:
        "By passing in the appropriate options, you can add a chore to given kid username under authenticated user's master account\n",
      successDescription: 'search results matching criteria',
    })
    .input(
      type({
        kidUsername: type('string'),
        'day?': type(
          "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Weekly' | 'Today'",
        ),
        'nfcTag?': type('string'),
        'status?': type('string'),
        choreName: type('string'),
        'choreDescription?': type('string'),
        'choreNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'blockDash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'oneTime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'extraAllowance?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'optional?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'reassignable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'canSteal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'startDate?': type('string'),
        'notes?': type('string'),
        'requireObjectDetection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'objectDetectionTag?': type('string'),
        'updatedByAutomation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'aiIcon?': type('string'),
        'isCalendar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(SuccessSchema),
  putKkidChorelist: oc
    .route({
      method: 'PUT',
      path: '/kkid/chorelist',
      tags: ['KKid'],
      summary: 'updates chore for given chore id',
      description:
        "By passing in the appropriate options, you can update the fields of a specific core within the authenticated user's master account\n",
      successDescription: 'search results matching criteria',
    })
    .input(
      type({
        idChoreList: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type('string'),
        'stolen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stolenBy?': type('string'),
        'nfcTag?': type('string'),
        'notes?': type('string'),
        'latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'altitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'updatedByAutomation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'whereDay?': type(
          "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Weekly' | 'Today'",
        ),
        'whereStatus?': type('string'),
        'whereName?': type('string'),
      }),
    )
    .output(SuccessSchema),
  deleteKkidChorelist: oc
    .route({
      method: 'DELETE',
      path: '/kkid/chorelist',
      tags: ['KKid'],
      summary: 'deletes chore for given chore id',
      description:
        "By passing in the appropriate options, you can delete a chore for the given chore id under authenticated user's master account\n",
      successDescription: 'deletion successful',
    })
    .input(
      type({
        idChoreList: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SuccessSchema),
  postKkidMasteruser: oc
    .route({
      method: 'POST',
      path: '/kkid/masteruser',
      tags: ['KKid'],
      summary: 'adds new master user account',
      description:
        'By passing in the appropriate variables this method creates a new user with master account access. (The use of this method is restricted to Superusers ONLY)\n',
      successDescription: 'User Added',
    })
    .input(
      type({
        username: type('string'),
        password: type('string'),
        email: type('string'),
        firstName: type('string'),
        lastName: type('string'),
      }),
    )
    .output(AddUserResponseSchema),
  getKkidShare: oc
    .route({
      method: 'GET',
      path: '/kkid/share',
      tags: ['KKid'],
      summary: 'Create Share Link',
      description: 'Create share link',
      successStatus: 201,
      successDescription: 'authenticated link created',
    })
    .input(
      type({
        linkUserId: type('string'),
        link: type(
          "'https://khome.kumpeapps.com/portal/wish-list.php' | 'https://khome.kumpeapps.com/portal/chores-today.php'",
        ),
        scope: type("'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'"),
        'scope2?': type("'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'"),
        'scope3?': type("'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'"),
        'scope4?': type("'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'"),
      }),
    )
    .output(_201ShareSchema),
  getKkidUser: oc
    .route({
      method: 'GET',
      path: '/kkid/user',
      tags: ['KKid'],
      summary: 'Gets user info',
      description: 'Gets user info for authenticated user',
      successDescription: 'search results matching criteria',
    })
    .input(
      type({
        'enableBool?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(UserlistSchema),
  getKkidUserlist: oc
    .route({
      method: 'GET',
      path: '/kkid/userlist',
      tags: ['KKid'],
      summary: 'returns list of users',
      description:
        "By passing in the appropriate options, you can search for\nusers within the authenticated user's master account\n",
      successDescription: 'search results matching criteria',
    })
    .input(
      type({
        'isChild?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isAdmin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableAllowance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableChores?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userID?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'username?': type('string'),
        'email?': type('string'),
      }),
    )
    .output(UserlistSchema),
  postKkidUserlist: oc
    .route({
      method: 'POST',
      path: '/kkid/userlist',
      tags: ['KKid'],
      summary: 'adds new child user',
      description:
        'By passing in the appropriate variables this method creates a new user and assigns it to the master account of the authenticated user. By default this user will have chores and allowance access.\n',
      successDescription: 'User Added',
    })
    .input(
      type({
        username: type('string'),
        password: type('string'),
        email: type('string'),
        firstName: type('string'),
        lastName: type('string'),
      }),
    )
    .output(AddUserResponseSchema),
  putKkidUserlist: oc
    .route({
      method: 'PUT',
      path: '/kkid/userlist',
      tags: ['KKid'],
      summary: 'updates user',
      description:
        "By passing in the appropriate variables this method updates the user's profile\n",
      successDescription: 'User Updated',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        username: type('string'),
        email: type('string'),
        firstName: type('string'),
        lastName: type('string'),
        'emoji?': type('string'),
        'tmdbKey?': type('string'),
        'enableWishList?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableChores?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableAllowance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableAdmin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableTmdb?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableObjectDetection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(AddUserResponseSchema),
  deleteKkidUserlist: oc
    .route({
      method: 'DELETE',
      path: '/kkid/userlist',
      tags: ['KKid'],
      summary: 'deletes user',
      description:
        'By passing in the appropriate variables this method deletes the specified user. (This function is restricted to Superusers ONLY)\n',
      successDescription: 'User Deleted',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getKkidWishlist: oc
    .route({
      method: 'GET',
      path: '/kkid/wishlist',
      tags: ['KKid'],
      summary: 'Get list of wishlist items',
      successDescription: 'search results matching criteria',
    })
    .input(
      type({
        'kidUserId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WishlistSchema),
  postKkidWishlist: oc
    .route({
      method: 'POST',
      path: '/kkid/wishlist',
      tags: ['KKid'],
      summary: "Add item to kid's wishlist",
      successStatus: 201,
      successDescription: 'search results matching criteria',
    })
    .input(
      type({
        kidUserId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        title: type('string'),
        'description?': type('string'),
        'priority?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'link?': type('string'),
      }),
    )
    .output(SuccessSchema),
  putKkidWishlist: oc
    .route({
      method: 'PUT',
      path: '/kkid/wishlist',
      tags: ['KKid'],
      summary: "Update item on kid's wishlist",
      successStatus: 201,
      successDescription: 'search results matching criteria',
    })
    .input(
      type({
        wishId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'title?': type('string'),
        'description?': type('string'),
        'priority?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'link?': type('string'),
      }),
    )
    .output(SuccessSchema),
  deleteKkidWishlist: oc
    .route({
      method: 'DELETE',
      path: '/kkid/wishlist',
      tags: ['KKid'],
      summary: 'Delete item from wishlist',
      successDescription: 'search results matching criteria',
    })
    .input(
      type({
        wishId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SuccessSchema),
}
