import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ContactFlowTypeSchema, ListContactFlowsResponseSchema } from '../components'

const t = initTRPC.create()

export const contactFlowsSummaryRouter = t.router({
  getContactFlowsSummaryInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          contactFlowTypes: Schema.optionalKey(
            Schema.Array(ContactFlowTypeSchema).check(Schema.isMaxLength(10)),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListContactFlowsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
