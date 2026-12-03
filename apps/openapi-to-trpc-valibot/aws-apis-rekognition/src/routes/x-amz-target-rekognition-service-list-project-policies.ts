import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListProjectPoliciesResponseSchema, ProjectArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListProjectPoliciesRouter = t.router({
  postXAmzTargetRekognitionServiceListProjectPolicies: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ProjectArn: v.intersect([
          ProjectArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the project for which you want to list the project policies.',
            ),
          ),
        ]),
      }),
    )
    .output(ListProjectPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
