import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        username: v.string(),
        password: v.string(),
        supportsYubikey: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    .input(v.object({ app_key: v.string() }))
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
    .input(v.object({ app_key: v.string(), comments: v.optional(v.string()) }))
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
      v.object({
        username: v.string(),
        password: v.string(),
        supportsYubikey: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    .input(v.object({ app_key: v.string() }))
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
    .input(v.object({ app_key: v.string(), comments: v.optional(v.string()) }))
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
      v.object({
        username: v.string(),
        password: v.string(),
        otp: v.optional(v.string()),
        deviceName: v.optional(v.string()),
        identifierForVendor: v.optional(v.string()),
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
    .input(v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }))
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
    .input(v.object({ auth_key: v.string() }))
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
    .input(v.object({ auth_key: v.string(), comments: v.optional(v.string()) }))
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
    .input(v.object({ otp: v.string() })),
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
    .input(v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }))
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
    .input(v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }))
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
    .input(v.object({ auth_key: v.string() }))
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
    .input(v.object({ auth_key: v.string(), comments: v.optional(v.string()) }))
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
      v.object({
        kidUserId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        transactionDays: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        kidUserId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        amount: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        description: v.string(),
        transactionType: v.pipe(
          v.picklist(['Add', 'Subtract']),
          v.description(
            'Sort order:\n * `Add` - Add Allowance\n * `Subtract` - Subtract Allowance\n',
          ),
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
      v.object({
        kidUserId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        tool: v.picklist(['register', 'subscribe', 'unsubscribe', 'send']),
        token: v.optional(v.string()),
        devicename: v.optional(v.string()),
        title: v.optional(v.string()),
        message: v.optional(v.string()),
        badge: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sound: v.optional(v.string()),
        section: v.optional(
          v.picklist([
            'Chores',
            'Chores-New',
            'Chores-Reminders',
            'Allowance',
            'Allowance-New',
            'WishList',
          ]),
        ),
        priority: v.optional(v.picklist(['passive', 'active', 'time-sensitive', 'critical'])),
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
      v.object({
        kidUsername: v.optional(v.string()),
        day: v.optional(
          v.picklist([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Weekly',
          ]),
        ),
        status: v.optional(v.string()),
        blockDash: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        optional: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        canSteal: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeCalendar: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        kidUsername: v.string(),
        day: v.optional(
          v.picklist([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Weekly',
            'Today',
          ]),
        ),
        nfcTag: v.optional(v.string()),
        status: v.optional(v.string()),
        choreName: v.string(),
        choreDescription: v.optional(v.string()),
        choreNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        blockDash: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        oneTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        extraAllowance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        optional: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        reassignable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        canSteal: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        startDate: v.optional(v.string()),
        notes: v.optional(v.string()),
        requireObjectDetection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        objectDetectionTag: v.optional(v.string()),
        updatedByAutomation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        aiIcon: v.optional(v.string()),
        isCalendar: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        idChoreList: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        status: v.optional(v.string()),
        stolen: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stolenBy: v.optional(v.string()),
        nfcTag: v.optional(v.string()),
        notes: v.optional(v.string()),
        latitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        longitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        altitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        updatedByAutomation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        whereDay: v.optional(
          v.picklist([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Weekly',
            'Today',
          ]),
        ),
        whereStatus: v.optional(v.string()),
        whereName: v.optional(v.string()),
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
      v.object({
        idChoreList: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        username: v.string(),
        password: v.string(),
        email: v.string(),
        firstName: v.string(),
        lastName: v.string(),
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
      v.object({
        linkUserId: v.string(),
        link: v.picklist([
          'https://khome.kumpeapps.com/portal/wish-list.php',
          'https://khome.kumpeapps.com/portal/chores-today.php',
        ]),
        scope: v.picklist(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
        scope2: v.optional(v.picklist(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin'])),
        scope3: v.optional(v.picklist(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin'])),
        scope4: v.optional(v.picklist(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin'])),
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
      v.object({
        enableBool: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        isChild: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isActive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isAdmin: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        enableAllowance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        enableChores: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        userID: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        username: v.optional(v.string()),
        email: v.optional(v.string()),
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
      v.object({
        username: v.string(),
        password: v.string(),
        email: v.string(),
        firstName: v.string(),
        lastName: v.string(),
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
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        username: v.string(),
        email: v.string(),
        firstName: v.string(),
        lastName: v.string(),
        emoji: v.optional(v.string()),
        tmdbKey: v.optional(v.string()),
        enableWishList: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        enableChores: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        enableAllowance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        enableAdmin: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        enableTmdb: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        enableObjectDetection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        kidUserId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        kidUserId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        title: v.string(),
        description: v.optional(v.string()),
        priority: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        link: v.optional(v.string()),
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
      v.object({
        wishId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        title: v.optional(v.string()),
        description: v.optional(v.string()),
        priority: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        link: v.optional(v.string()),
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
      v.object({
        wishId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(SuccessSchema),
}
