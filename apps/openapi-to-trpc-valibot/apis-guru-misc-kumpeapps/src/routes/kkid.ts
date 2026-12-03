import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const kkidRouter = t.router({
  getKkidAllowance: t.procedure
    .input(
      v.object({
        kidUserId: v.pipe(v.number(), v.integer()),
        transactionDays: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AllowanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidAllowance: t.procedure
    .input(
      v.object({
        kidUserId: v.pipe(v.number(), v.integer()),
        amount: v.number(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidApns: t.procedure
    .input(
      v.object({
        kidUserId: v.pipe(v.number(), v.integer()),
        tool: v.picklist(['register', 'subscribe', 'unsubscribe', 'send']),
        token: v.optional(v.string()),
        devicename: v.optional(v.string()),
        title: v.optional(v.string()),
        message: v.optional(v.string()),
        badge: v.optional(v.pipe(v.number(), v.integer())),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidChorelist: t.procedure
    .input(
      v.partial(
        v.object({
          kidUsername: v.string(),
          day: v.picklist([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Weekly',
          ]),
          status: v.string(),
          blockDash: v.boolean(),
          optional: v.boolean(),
          canSteal: v.boolean(),
          includeCalendar: v.boolean(),
        }),
      ),
    )
    .output(ChorelistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKkidChorelist: t.procedure
    .input(
      v.object({
        idChoreList: v.pipe(v.number(), v.integer()),
        status: v.optional(v.string()),
        stolen: v.optional(v.boolean()),
        stolenBy: v.optional(v.string()),
        nfcTag: v.optional(v.string()),
        notes: v.optional(v.string()),
        latitude: v.optional(v.pipe(v.number(), v.integer())),
        longitude: v.optional(v.pipe(v.number(), v.integer())),
        altitude: v.optional(v.pipe(v.number(), v.integer())),
        updatedByAutomation: v.optional(v.boolean()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidChorelist: t.procedure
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
        choreNumber: v.optional(v.pipe(v.number(), v.integer())),
        blockDash: v.optional(v.boolean()),
        oneTime: v.optional(v.boolean()),
        extraAllowance: v.optional(v.pipe(v.number(), v.integer())),
        optional: v.optional(v.boolean()),
        reassignable: v.optional(v.boolean()),
        canSteal: v.optional(v.boolean()),
        startDate: v.optional(v.string()),
        notes: v.optional(v.string()),
        requireObjectDetection: v.optional(v.boolean()),
        objectDetectionTag: v.optional(v.string()),
        updatedByAutomation: v.optional(v.boolean()),
        aiIcon: v.optional(v.string()),
        isCalendar: v.optional(v.boolean()),
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKkidChorelist: t.procedure
    .input(v.object({ idChoreList: v.pipe(v.number(), v.integer()) }))
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidMasteruser: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidShare: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidUser: t.procedure
    .input(v.partial(v.object({ enableBool: v.boolean() })))
    .output(UserlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidUserlist: t.procedure
    .input(
      v.partial(
        v.object({
          isChild: v.boolean(),
          isActive: v.boolean(),
          isAdmin: v.boolean(),
          enableAllowance: v.boolean(),
          enableChores: v.boolean(),
          userID: v.pipe(v.number(), v.integer()),
          username: v.string(),
          email: v.string(),
        }),
      ),
    )
    .output(UserlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKkidUserlist: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        username: v.string(),
        email: v.string(),
        firstName: v.string(),
        lastName: v.string(),
        emoji: v.optional(v.string()),
        tmdbKey: v.optional(v.string()),
        enableWishList: v.optional(v.boolean()),
        enableChores: v.optional(v.boolean()),
        enableAllowance: v.optional(v.boolean()),
        enableAdmin: v.optional(v.boolean()),
        enableTmdb: v.optional(v.boolean()),
        enableObjectDetection: v.optional(v.boolean()),
      }),
    )
    .output(AddUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidUserlist: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKkidUserlist: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidWishlist: t.procedure
    .input(v.partial(v.object({ kidUserId: v.pipe(v.number(), v.integer()) })))
    .output(WishlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKkidWishlist: t.procedure
    .input(
      v.object({
        wishId: v.pipe(v.number(), v.integer()),
        title: v.optional(v.string()),
        description: v.optional(v.string()),
        priority: v.optional(v.pipe(v.number(), v.integer())),
        link: v.optional(v.string()),
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidWishlist: t.procedure
    .input(
      v.object({
        kidUserId: v.pipe(v.number(), v.integer()),
        title: v.string(),
        description: v.optional(v.string()),
        priority: v.optional(v.pipe(v.number(), v.integer())),
        link: v.optional(v.string()),
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKkidWishlist: t.procedure
    .input(v.object({ wishId: v.pipe(v.number(), v.integer()) }))
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
