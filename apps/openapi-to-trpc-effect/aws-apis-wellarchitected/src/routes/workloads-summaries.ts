import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListWorkloadsOutputSchema } from '../components'

const t = initTRPC.create()

export const workloadsSummariesRouter = t.router({
  postWorkloadsSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          WorkloadNamePrefix: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'An optional string added to the beginning of each workload name returned in the results.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkloadsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
