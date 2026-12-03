import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionRetrieveEnvironmentInfoRouter = t.router({
  getActionRetrieveEnvironmentInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EnvironmentId: Schema.optionalKey(Schema.String),
          EnvironmentName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ),
          ),
          InfoType: Schema.Literals(['tail', 'bundle']),
          Action: Schema.Literal('RetrieveEnvironmentInfo'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRetrieveEnvironmentInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RetrieveEnvironmentInfo'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
