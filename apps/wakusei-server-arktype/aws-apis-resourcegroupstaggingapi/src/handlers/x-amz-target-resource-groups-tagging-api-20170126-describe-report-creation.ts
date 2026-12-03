import { os } from '@orpc/server'
import {
  DescribeReportCreationInputSchema,
  DescribeReportCreationOutputSchema,
} from '../components'

export const postXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation',
    description:
      "<p>Describes the status of the <code>StartReportCreation</code> operation. </p> <p>You can call this operation only from the organization's management account and from the us-east-1 Region.</p>",
    successDescription: 'Success',
  })
  .input(DescribeReportCreationInputSchema)
  .output(DescribeReportCreationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
