import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ kidUserId: z.int(), transactionDays: z.int().exactOptional() }))
    .output(AllowanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidAllowance: t.procedure
    .input(
      z.object({
        kidUserId: z.int(),
        amount: z.number(),
        description: z.string(),
        transactionType: z
          .enum(['Add', 'Subtract'])
          .meta({
            description:
              'Sort order:\n * `Add` - Add Allowance\n * `Subtract` - Subtract Allowance\n',
          }),
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidApns: t.procedure
    .input(
      z.object({
        kidUserId: z.int(),
        tool: z.enum(['register', 'subscribe', 'unsubscribe', 'send']),
        token: z.string().exactOptional(),
        devicename: z.string().exactOptional(),
        title: z.string().exactOptional(),
        message: z.string().exactOptional(),
        badge: z.int().exactOptional(),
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
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidChorelist: t.procedure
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
        blockDash: z.boolean().exactOptional(),
        optional: z.boolean().exactOptional(),
        canSteal: z.boolean().exactOptional(),
        includeCalendar: z.boolean().exactOptional(),
      }),
    )
    .output(ChorelistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKkidChorelist: t.procedure
    .input(
      z.object({
        idChoreList: z.int(),
        status: z.string().exactOptional(),
        stolen: z.boolean().exactOptional(),
        stolenBy: z.string().exactOptional(),
        nfcTag: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        latitude: z.int().exactOptional(),
        longitude: z.int().exactOptional(),
        altitude: z.int().exactOptional(),
        updatedByAutomation: z.boolean().exactOptional(),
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
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidChorelist: t.procedure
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
        choreNumber: z.int().exactOptional(),
        blockDash: z.boolean().exactOptional(),
        oneTime: z.boolean().exactOptional(),
        extraAllowance: z.int().exactOptional(),
        optional: z.boolean().exactOptional(),
        reassignable: z.boolean().exactOptional(),
        canSteal: z.boolean().exactOptional(),
        startDate: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        requireObjectDetection: z.boolean().exactOptional(),
        objectDetectionTag: z.string().exactOptional(),
        updatedByAutomation: z.boolean().exactOptional(),
        aiIcon: z.string().exactOptional(),
        isCalendar: z.boolean().exactOptional(),
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKkidChorelist: t.procedure
    .input(z.object({ idChoreList: z.int() }))
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidMasteruser: t.procedure
    .input(
      z.object({
        username: z.string(),
        password: z.string(),
        email: z.string(),
        firstName: z.string(),
        lastName: z.string(),
      }),
    )
    .output(AddUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidShare: t.procedure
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
    .output(_201ShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidUser: t.procedure
    .input(z.object({ enableBool: z.boolean().exactOptional() }))
    .output(UserlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidUserlist: t.procedure
    .input(
      z.object({
        isChild: z.boolean().exactOptional(),
        isActive: z.boolean().exactOptional(),
        isAdmin: z.boolean().exactOptional(),
        enableAllowance: z.boolean().exactOptional(),
        enableChores: z.boolean().exactOptional(),
        userID: z.int().exactOptional(),
        username: z.string().exactOptional(),
        email: z.string().exactOptional(),
      }),
    )
    .output(UserlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKkidUserlist: t.procedure
    .input(
      z.object({
        userID: z.int(),
        username: z.string(),
        email: z.string(),
        firstName: z.string(),
        lastName: z.string(),
        emoji: z.string().exactOptional(),
        tmdbKey: z.string().exactOptional(),
        enableWishList: z.boolean().exactOptional(),
        enableChores: z.boolean().exactOptional(),
        enableAllowance: z.boolean().exactOptional(),
        enableAdmin: z.boolean().exactOptional(),
        enableTmdb: z.boolean().exactOptional(),
        enableObjectDetection: z.boolean().exactOptional(),
      }),
    )
    .output(AddUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidUserlist: t.procedure
    .input(
      z.object({
        username: z.string(),
        password: z.string(),
        email: z.string(),
        firstName: z.string(),
        lastName: z.string(),
      }),
    )
    .output(AddUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKkidUserlist: t.procedure.input(z.object({ userID: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getKkidWishlist: t.procedure
    .input(z.object({ kidUserId: z.int().exactOptional() }))
    .output(WishlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKkidWishlist: t.procedure
    .input(
      z.object({
        wishId: z.int(),
        title: z.string().exactOptional(),
        description: z.string().exactOptional(),
        priority: z.int().exactOptional(),
        link: z.string().exactOptional(),
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidWishlist: t.procedure
    .input(
      z.object({
        kidUserId: z.int(),
        title: z.string(),
        description: z.string().exactOptional(),
        priority: z.int().exactOptional(),
        link: z.string().exactOptional(),
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKkidWishlist: t.procedure
    .input(z.object({ wishId: z.int() }))
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
