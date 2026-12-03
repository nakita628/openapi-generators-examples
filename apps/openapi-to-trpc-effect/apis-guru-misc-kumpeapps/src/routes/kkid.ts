import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kidUserId: Schema.Number.check(Schema.isInt()),
          transactionDays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllowanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidAllowance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kidUserId: Schema.Number.check(Schema.isInt()),
          amount: Schema.Number,
          description: Schema.String,
          transactionType: Schema.Literals(['Add', 'Subtract']).annotate({
            description:
              'Sort order:\n * `Add` - Add Allowance\n * `Subtract` - Subtract Allowance\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidApns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kidUserId: Schema.Number.check(Schema.isInt()),
          tool: Schema.Literals(['register', 'subscribe', 'unsubscribe', 'send']),
          token: Schema.optionalKey(Schema.String),
          devicename: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(Schema.String),
          badge: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sound: Schema.optionalKey(Schema.String),
          section: Schema.optionalKey(
            Schema.Literals([
              'Chores',
              'Chores-New',
              'Chores-Reminders',
              'Allowance',
              'Allowance-New',
              'WishList',
            ]),
          ),
          priority: Schema.optionalKey(
            Schema.Literals(['passive', 'active', 'time-sensitive', 'critical']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidChorelist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kidUsername: Schema.optionalKey(Schema.String),
          day: Schema.optionalKey(
            Schema.Literals([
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
          status: Schema.optionalKey(Schema.String),
          blockDash: Schema.optionalKey(Schema.Boolean),
          optional: Schema.optionalKey(Schema.Boolean),
          canSteal: Schema.optionalKey(Schema.Boolean),
          includeCalendar: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChorelistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKkidChorelist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChoreList: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(Schema.String),
          stolen: Schema.optionalKey(Schema.Boolean),
          stolenBy: Schema.optionalKey(Schema.String),
          nfcTag: Schema.optionalKey(Schema.String),
          notes: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          longitude: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          altitude: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updatedByAutomation: Schema.optionalKey(Schema.Boolean),
          whereDay: Schema.optionalKey(
            Schema.Literals([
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
          whereStatus: Schema.optionalKey(Schema.String),
          whereName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidChorelist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kidUsername: Schema.String,
          day: Schema.optionalKey(
            Schema.Literals([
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
          nfcTag: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          choreName: Schema.String,
          choreDescription: Schema.optionalKey(Schema.String),
          choreNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          blockDash: Schema.optionalKey(Schema.Boolean),
          oneTime: Schema.optionalKey(Schema.Boolean),
          extraAllowance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          optional: Schema.optionalKey(Schema.Boolean),
          reassignable: Schema.optionalKey(Schema.Boolean),
          canSteal: Schema.optionalKey(Schema.Boolean),
          startDate: Schema.optionalKey(Schema.String),
          notes: Schema.optionalKey(Schema.String),
          requireObjectDetection: Schema.optionalKey(Schema.Boolean),
          objectDetectionTag: Schema.optionalKey(Schema.String),
          updatedByAutomation: Schema.optionalKey(Schema.Boolean),
          aiIcon: Schema.optionalKey(Schema.String),
          isCalendar: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKkidChorelist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idChoreList: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidMasteruser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          password: Schema.String,
          email: Schema.String,
          firstName: Schema.String,
          lastName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linkUserId: Schema.String,
          link: Schema.Literals([
            'https://khome.kumpeapps.com/portal/wish-list.php',
            'https://khome.kumpeapps.com/portal/chores-today.php',
          ]),
          scope: Schema.Literals(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
          scope2: Schema.optionalKey(
            Schema.Literals(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
          ),
          scope3: Schema.optionalKey(
            Schema.Literals(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
          ),
          scope4: Schema.optionalKey(
            Schema.Literals(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(_201ShareSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ enableBool: Schema.optionalKey(Schema.Boolean) })),
    )
    .output(Schema.toStandardSchemaV1(UserlistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidUserlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isChild: Schema.optionalKey(Schema.Boolean),
          isActive: Schema.optionalKey(Schema.Boolean),
          isAdmin: Schema.optionalKey(Schema.Boolean),
          enableAllowance: Schema.optionalKey(Schema.Boolean),
          enableChores: Schema.optionalKey(Schema.Boolean),
          userID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          username: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserlistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKkidUserlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          username: Schema.String,
          email: Schema.String,
          firstName: Schema.String,
          lastName: Schema.String,
          emoji: Schema.optionalKey(Schema.String),
          tmdbKey: Schema.optionalKey(Schema.String),
          enableWishList: Schema.optionalKey(Schema.Boolean),
          enableChores: Schema.optionalKey(Schema.Boolean),
          enableAllowance: Schema.optionalKey(Schema.Boolean),
          enableAdmin: Schema.optionalKey(Schema.Boolean),
          enableTmdb: Schema.optionalKey(Schema.Boolean),
          enableObjectDetection: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidUserlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          password: Schema.String,
          email: Schema.String,
          firstName: Schema.String,
          lastName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKkidUserlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidWishlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ kidUserId: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WishlistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKkidWishlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wishId: Schema.Number.check(Schema.isInt()),
          title: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          link: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidWishlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kidUserId: Schema.Number.check(Schema.isInt()),
          title: Schema.String,
          description: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          link: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKkidWishlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ wishId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
