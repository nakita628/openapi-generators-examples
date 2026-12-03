import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeRetentionConfigurationsResponseSchema,
  RetentionConfigurationNameListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeRetentionConfigurations: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        RetentionConfigurationNames: z
          .intersection(
            RetentionConfigurationNameListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of names of retention configurations for which you want details. If you do not specify a name, Config returns details for all the retention configurations for that account.</p> <note> <p>Currently, Config supports only one retention configuration per region in your account.</p> </note>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeRetentionConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
