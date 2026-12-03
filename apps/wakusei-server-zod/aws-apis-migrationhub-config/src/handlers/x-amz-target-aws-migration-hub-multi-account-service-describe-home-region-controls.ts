import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ControlIdSchema,
  DescribeHomeRegionControlsResultSchema,
  HomeRegionSchema,
  TargetSchema,
} from '../components'

export const postXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControls = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls',
    description:
      'This API permits filtering on the <code>ControlId</code> and <code>HomeRegion</code> fields.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ControlId: z
        .intersection(
          ControlIdSchema,
          z
            .any()
            .meta({
              description:
                'The <code>ControlID</code> is a unique identifier string of your <code>HomeRegionControl</code> object.',
            }),
        )
        .exactOptional(),
      HomeRegion: z
        .intersection(
          HomeRegionSchema,
          z.any().meta({ description: "The name of the home region you'd like to view." }),
        )
        .exactOptional(),
      Target: z
        .intersection(
          TargetSchema,
          z
            .any()
            .meta({
              description:
                'The target parameter specifies the identifier to which the home region is applied, which is always of type <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeHomeRegionControlsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
