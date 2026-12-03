import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApplicationIdsSchema, ListApplicationStatesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListApplicationStatesRouter = t.router({
  postXAmzTargetAWSMigrationHubListApplicationStates: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ApplicationIds: v.intersect([
            ApplicationIdsSchema,
            v.pipe(
              v.any(),
              v.description(
                'The configurationIds from the Application Discovery Service that uniquely identifies your applications.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListApplicationStatesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
