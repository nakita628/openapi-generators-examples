import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'kidUsername?': type('string'),
      'day?': type(
        "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Weekly'",
      ),
      'status?': type('string'),
      'blockDash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'blockDash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'updatedByAutomation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'aiIcon?': type('string'),
      'isCalendar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'updatedByAutomation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'whereDay?': type(
        "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Weekly' | 'Today'",
      ),
      'whereStatus?': type('string'),
      'whereName?': type('string'),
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
    type({
      idChoreList: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      username: type('string'),
      password: type('string'),
      email: type('string'),
      firstName: type('string'),
      lastName: type('string'),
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
    type({
      'enableBool?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      username: type('string'),
      password: type('string'),
      email: type('string'),
      firstName: type('string'),
      lastName: type('string'),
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
      'enableTmdb?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enableObjectDetection?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'kidUserId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      wishId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
