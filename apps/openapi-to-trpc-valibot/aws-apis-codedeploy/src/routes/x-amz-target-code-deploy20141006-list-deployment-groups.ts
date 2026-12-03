import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApplicationNameSchema, ListDeploymentGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListDeploymentGroupsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListDeploymentGroups: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        applicationName: v.intersect([
          ApplicationNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
            ),
          ),
        ]),
      }),
    )
    .output(ListDeploymentGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
