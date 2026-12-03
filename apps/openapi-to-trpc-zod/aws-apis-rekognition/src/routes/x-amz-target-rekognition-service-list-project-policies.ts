import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListProjectPoliciesResponseSchema, ProjectArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListProjectPoliciesRouter = t.router({
  postXAmzTargetRekognitionServiceListProjectPolicies: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ProjectArn: z.intersection(
          ProjectArnSchema,
          z
            .any()
            .meta({
              description:
                'The ARN of the project for which you want to list the project policies.',
            }),
        ),
      }),
    )
    .output(ListProjectPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
