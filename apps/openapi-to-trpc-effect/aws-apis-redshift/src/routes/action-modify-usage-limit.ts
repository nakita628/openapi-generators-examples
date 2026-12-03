import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyUsageLimitRouter = t.router({
  getActionModifyUsageLimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UsageLimitId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          Amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          BreachAction: Schema.optionalKey(Schema.Literals(['log', 'emit-metric', 'disable'])),
          Action: Schema.Literal('ModifyUsageLimit'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyUsageLimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyUsageLimit'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
