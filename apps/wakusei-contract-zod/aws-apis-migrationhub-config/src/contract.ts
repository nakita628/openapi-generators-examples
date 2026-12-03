import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ControlIdSchema,
  CreateHomeRegionControlRequestSchema,
  CreateHomeRegionControlResultSchema,
  DescribeHomeRegionControlsResultSchema,
  GetHomeRegionRequestSchema,
  GetHomeRegionResultSchema,
  HomeRegionSchema,
  TargetSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControl: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl',
      description: 'This API sets up the home region for the calling account only.',
      successDescription: 'Success',
    })
    .input(CreateHomeRegionControlRequestSchema)
    .output(CreateHomeRegionControlResultSchema),
  postXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControls: oc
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
    .output(DescribeHomeRegionControlsResultSchema),
  postXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion',
      description:
        "Returns the calling account’s home region, if configured. This API is used by other AWS services to determine the regional endpoint for calling AWS Application Discovery Service and Migration Hub. You must call <code>GetHomeRegion</code> at least once before you call any other AWS Application Discovery Service and AWS Migration Hub APIs, to obtain the account's Migration Hub home region.",
      successDescription: 'Success',
    })
    .input(GetHomeRegionRequestSchema)
    .output(GetHomeRegionResultSchema),
}
