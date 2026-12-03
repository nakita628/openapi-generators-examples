import { os } from '@orpc/server'
import {
  DescribeSeverityLevelsRequestSchema,
  DescribeSeverityLevelsResponseSchema,
} from '../components'

export const postXAmzTargetAWSSupport20130415DescribeSeverityLevels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels',
    description:
      '<p>Returns the list of severity levels that you can assign to a support case. The severity level for a case is also a field in the <a>CaseDetails</a> data type that you include for a <a>CreateCase</a> request.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(DescribeSeverityLevelsRequestSchema)
  .output(DescribeSeverityLevelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
