import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetMinuteUsageResponseSchema } from '../components'

const t = initTRPC.create()

export const minuteUsageRouter = t.router({
  postMinuteUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({ description: 'The month being requested, with a value of 1-12.' }),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2018),
            Schema.isLessThanOrEqualTo(3000),
          ).annotate({ description: 'The year being requested, in the format of YYYY.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMinuteUsageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
