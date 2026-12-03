import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAnomalousLogGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const listLogAnomaliesRouter = t.router({
  postListLogAnomalies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          InsightId: Schema.String.check(
            Schema.isPattern(/^[\w-]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: ' The ID of the insight containing the log groups. ' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAnomalousLogGroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
