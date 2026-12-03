import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApplicationIdsSchema, ListApplicationStatesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListApplicationStatesRouter = t.router({
  postXAmzTargetAWSMigrationHubListApplicationStates: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ApplicationIds: z
          .intersection(
            ApplicationIdsSchema,
            z
              .any()
              .meta({
                description:
                  'The configurationIds from the Application Discovery Service that uniquely identifies your applications.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListApplicationStatesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
