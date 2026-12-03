import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ControlId: v.optional(
        v.intersect([
          ControlIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>ControlID</code> is a unique identifier string of your <code>HomeRegionControl</code> object.',
            ),
          ),
        ]),
      ),
      HomeRegion: v.optional(
        v.intersect([
          HomeRegionSchema,
          v.pipe(v.any(), v.description("The name of the home region you'd like to view.")),
        ]),
      ),
      Target: v.optional(
        v.intersect([
          TargetSchema,
          v.pipe(
            v.any(),
            v.description(
              'The target parameter specifies the identifier to which the home region is applied, which is always of type <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeHomeRegionControlsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
