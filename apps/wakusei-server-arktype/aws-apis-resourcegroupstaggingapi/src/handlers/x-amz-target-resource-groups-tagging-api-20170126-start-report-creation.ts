import { os } from '@orpc/server'
import { StartReportCreationInputSchema, StartReportCreationOutputSchema } from '../components'

export const postXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation',
    description:
      "<p>Generates a report that lists all tagged resources in the accounts across your organization and tells whether each resource is compliant with the effective tag policy. Compliance data is refreshed daily. The report is generated asynchronously.</p> <p>The generated report is saved to the following location:</p> <p> <code>s3://example-bucket/AwsTagPolicies/o-exampleorgid/YYYY-MM-ddTHH:mm:ssZ/report.csv</code> </p> <p>You can call this operation only from the organization's management account and from the us-east-1 Region.</p>",
    successDescription: 'Success',
  })
  .input(StartReportCreationInputSchema)
  .output(StartReportCreationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
