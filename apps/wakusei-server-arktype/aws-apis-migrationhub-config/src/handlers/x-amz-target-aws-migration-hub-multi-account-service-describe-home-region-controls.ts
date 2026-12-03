import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'ControlId?': type(ControlIdSchema).and(
        type('unknown').describe(
          'The <code>ControlID</code> is a unique identifier string of your <code>HomeRegionControl</code> object.',
        ),
      ),
      'HomeRegion?': type(HomeRegionSchema).and(
        type('unknown').describe("The name of the home region you'd like to view."),
      ),
      'Target?': type(TargetSchema).and(
        type('unknown').describe(
          'The target parameter specifies the identifier to which the home region is applied, which is always of type <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
        ),
      ),
    }),
  )
  .output(DescribeHomeRegionControlsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
