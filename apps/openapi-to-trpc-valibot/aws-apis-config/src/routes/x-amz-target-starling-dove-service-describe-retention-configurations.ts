import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeRetentionConfigurationsResponseSchema,
  RetentionConfigurationNameListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeRetentionConfigurations: t.procedure
    .input(
      v.partial(
        v.object({
          NextToken: v.string(),
          RetentionConfigurationNames: v.intersect([
            RetentionConfigurationNameListSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A list of names of retention configurations for which you want details. If you do not specify a name, Config returns details for all the retention configurations for that account.</p> <note> <p>Currently, Config supports only one retention configuration per region in your account.</p> </note>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeRetentionConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
