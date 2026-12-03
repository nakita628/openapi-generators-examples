import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionSetInstanceHealthRouter = t.router({
  getActionSetInstanceHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          HealthStatus: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
          ShouldRespectGracePeriod: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('SetInstanceHealth'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetInstanceHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetInstanceHealth'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
