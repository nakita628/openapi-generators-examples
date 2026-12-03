import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConfirmTopicRuleDestinationResponseSchema } from '../components'

const t = initTRPC.create()

export const confirmdestinationRouter = t.router({
  getConfirmdestinationConfirmationToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confirmationToken: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfirmTopicRuleDestinationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
