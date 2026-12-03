import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AutoScalingConfigurationNameSchema,
  BooleanSchema,
  ListAutoScalingConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListAutoScalingConfigurationsRouter = t.router({
  postXAmzTargetAppRunnerListAutoScalingConfigurations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AutoScalingConfigurationName: z
          .intersection(
            AutoScalingConfigurationNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the App Runner auto scaling configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
              }),
          )
          .exactOptional(),
        LatestOnly: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAutoScalingConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
