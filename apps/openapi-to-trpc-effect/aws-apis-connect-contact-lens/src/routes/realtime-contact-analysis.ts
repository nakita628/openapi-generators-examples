import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListRealtimeContactAnalysisSegmentsResponseSchema } from '../components'

const t = initTRPC.create()

export const realtimeContactAnalysisRouter = t.router({
  postRealtimeContactAnalysisAnalysisSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          InstanceId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The identifier of the Amazon Connect instance.' }),
          ContactId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The identifier of the contact.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRealtimeContactAnalysisSegmentsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
