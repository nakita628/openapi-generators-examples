import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeRetentionConfigurationsResponseSchema,
  RetentionConfigurationNameListSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeRetentionConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations',
    description:
      '<p>Returns the details of one or more retention configurations. If the retention configuration name is not specified, this action returns the details for all the retention configurations for that account.</p> <note> <p>Currently, Config supports only one retention configuration per region in your account.</p> </note>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
