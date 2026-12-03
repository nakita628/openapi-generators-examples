import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApplicationNameSchema, ListDeploymentGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListDeploymentGroupsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListDeploymentGroups: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        applicationName: z.intersection(
          ApplicationNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
            }),
        ),
      }),
    )
    .output(ListDeploymentGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
