import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddUserResponseSchema,
  AllowanceSchema,
  ChorelistSchema,
  SuccessSchema,
  UserlistSchema,
  WishlistSchema,
  _201ShareSchema,
} from '../components'

export const getKkidAllowance = os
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
  .output(AllowanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKkidAllowance = os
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
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKkidApns = os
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
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKkidChorelist = os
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
  .output(ChorelistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKkidChorelist = os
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
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKkidChorelist = os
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
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKkidChorelist = os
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
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKkidMasteruser = os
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
  .output(AddUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKkidShare = os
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
  .output(_201ShareSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKkidUser = os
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
  .output(UserlistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKkidUserlist = os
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
  .output(UserlistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKkidUserlist = os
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
  .output(AddUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKkidUserlist = os
  .route({
    method: 'PUT',
    path: '/kkid/userlist',
    tags: ['KKid'],
    summary: 'updates user',
    description: "By passing in the appropriate variables this method updates the user's profile\n",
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
  .output(AddUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKkidUserlist = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKkidWishlist = os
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
  .output(WishlistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKkidWishlist = os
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
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKkidWishlist = os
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
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKkidWishlist = os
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
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
