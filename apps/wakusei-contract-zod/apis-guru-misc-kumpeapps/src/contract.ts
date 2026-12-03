import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({ username: z.string(), password: z.string(), supportsYubikey: z.stringbool() }),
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
    .input(z.object({ app_key: z.string() }))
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
    .input(z.object({ app_key: z.string(), comments: z.string().exactOptional() }))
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
      z.object({ username: z.string(), password: z.string(), supportsYubikey: z.stringbool() }),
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
    .input(z.object({ app_key: z.string() }))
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
    .input(z.object({ app_key: z.string(), comments: z.string().exactOptional() }))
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
      z.object({
        username: z.string(),
        password: z.string(),
        otp: z.string().exactOptional(),
        deviceName: z.string().exactOptional(),
        identifierForVendor: z.string().exactOptional(),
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
    .input(
      z.object({ username: z.string(), password: z.string(), otp: z.string().exactOptional() }),
    )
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
    .input(z.object({ auth_key: z.string() }))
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
    .input(z.object({ auth_key: z.string(), comments: z.string().exactOptional() }))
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
    .input(z.object({ otp: z.string() })),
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
    .input(
      z.object({ username: z.string(), password: z.string(), otp: z.string().exactOptional() }),
    )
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
    .input(
      z.object({ username: z.string(), password: z.string(), otp: z.string().exactOptional() }),
    )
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
    .input(z.object({ auth_key: z.string() }))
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
    .input(z.object({ auth_key: z.string(), comments: z.string().exactOptional() }))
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
      z.object({
        kidUserId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        transactionDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        kidUserId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        description: z.string(),
        transactionType: z
          .enum(['Add', 'Subtract'])
          .meta({
            description:
              'Sort order:\n * `Add` - Add Allowance\n * `Subtract` - Subtract Allowance\n',
          }),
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
      z.object({
        kidUserId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        tool: z.enum(['register', 'subscribe', 'unsubscribe', 'send']),
        token: z.string().exactOptional(),
        devicename: z.string().exactOptional(),
        title: z.string().exactOptional(),
        message: z.string().exactOptional(),
        badge: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sound: z.string().exactOptional(),
        section: z
          .enum([
            'Chores',
            'Chores-New',
            'Chores-Reminders',
            'Allowance',
            'Allowance-New',
            'WishList',
          ])
          .exactOptional(),
        priority: z.enum(['passive', 'active', 'time-sensitive', 'critical']).exactOptional(),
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
      z.object({
        kidUsername: z.string().exactOptional(),
        day: z
          .enum([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Weekly',
          ])
          .exactOptional(),
        status: z.string().exactOptional(),
        blockDash: z.stringbool().exactOptional(),
        optional: z.stringbool().exactOptional(),
        canSteal: z.stringbool().exactOptional(),
        includeCalendar: z.stringbool().exactOptional(),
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
      z.object({
        kidUsername: z.string(),
        day: z
          .enum([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Weekly',
            'Today',
          ])
          .exactOptional(),
        nfcTag: z.string().exactOptional(),
        status: z.string().exactOptional(),
        choreName: z.string(),
        choreDescription: z.string().exactOptional(),
        choreNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        blockDash: z.stringbool().exactOptional(),
        oneTime: z.stringbool().exactOptional(),
        extraAllowance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        optional: z.stringbool().exactOptional(),
        reassignable: z.stringbool().exactOptional(),
        canSteal: z.stringbool().exactOptional(),
        startDate: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        requireObjectDetection: z.stringbool().exactOptional(),
        objectDetectionTag: z.string().exactOptional(),
        updatedByAutomation: z.stringbool().exactOptional(),
        aiIcon: z.string().exactOptional(),
        isCalendar: z.stringbool().exactOptional(),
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
      z.object({
        idChoreList: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        status: z.string().exactOptional(),
        stolen: z.stringbool().exactOptional(),
        stolenBy: z.string().exactOptional(),
        nfcTag: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        altitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        updatedByAutomation: z.stringbool().exactOptional(),
        whereDay: z
          .enum([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Weekly',
            'Today',
          ])
          .exactOptional(),
        whereStatus: z.string().exactOptional(),
        whereName: z.string().exactOptional(),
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
      z.object({
        idChoreList: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        username: z.string(),
        password: z.string(),
        email: z.string(),
        firstName: z.string(),
        lastName: z.string(),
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
      z.object({
        linkUserId: z.string(),
        link: z.enum([
          'https://khome.kumpeapps.com/portal/wish-list.php',
          'https://khome.kumpeapps.com/portal/chores-today.php',
        ]),
        scope: z.enum(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
        scope2: z.enum(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']).exactOptional(),
        scope3: z.enum(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']).exactOptional(),
        scope4: z.enum(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']).exactOptional(),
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
    .input(z.object({ enableBool: z.stringbool().exactOptional() }))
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
      z.object({
        isChild: z.stringbool().exactOptional(),
        isActive: z.stringbool().exactOptional(),
        isAdmin: z.stringbool().exactOptional(),
        enableAllowance: z.stringbool().exactOptional(),
        enableChores: z.stringbool().exactOptional(),
        userID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
        email: z.string().exactOptional(),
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
      z.object({
        username: z.string(),
        password: z.string(),
        email: z.string(),
        firstName: z.string(),
        lastName: z.string(),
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
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        username: z.string(),
        email: z.string(),
        firstName: z.string(),
        lastName: z.string(),
        emoji: z.string().exactOptional(),
        tmdbKey: z.string().exactOptional(),
        enableWishList: z.stringbool().exactOptional(),
        enableChores: z.stringbool().exactOptional(),
        enableAllowance: z.stringbool().exactOptional(),
        enableAdmin: z.stringbool().exactOptional(),
        enableTmdb: z.stringbool().exactOptional(),
        enableObjectDetection: z.stringbool().exactOptional(),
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
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        kidUserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        kidUserId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        title: z.string(),
        description: z.string().exactOptional(),
        priority: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        link: z.string().exactOptional(),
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
      z.object({
        wishId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        title: z.string().exactOptional(),
        description: z.string().exactOptional(),
        priority: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        link: z.string().exactOptional(),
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
      z.object({
        wishId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(SuccessSchema),
}
