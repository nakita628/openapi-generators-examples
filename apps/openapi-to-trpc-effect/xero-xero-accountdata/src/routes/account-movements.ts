import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountMovementsResponseSchema } from '../components'

const t = initTRPC.create()

export const accountMovementsRouter = t.router({
  getAccountMovements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountingBasis: Schema.Literals(['ACCRUAL', 'CASH']),
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          comparisonPeriodCount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          comparisonPeriodSize: Schema.optionalKey(
            Schema.Literals(['DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR']),
          ),
          accountIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMaxLength(50)),
          ),
          class: Schema.optionalKey(
            Schema.Array(Schema.Literals(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
          ),
          type: Schema.optionalKey(Schema.Array(Schema.String)),
          systemAccountCodes: Schema.optionalKey(Schema.Array(Schema.String)),
          trackingItemIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          unassignedToTrackingCategoryIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountMovementsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
