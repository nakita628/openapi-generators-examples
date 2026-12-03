import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AfterTimeSchema,
  BeforeTimeSchema,
  CaseIdSchema,
  DescribeCommunicationsResponseSchema,
} from '../components'

export const postXAmzTargetAWSSupport20130415DescribeCommunications = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSupport_20130415.DescribeCommunications',
    description:
      '<p>Returns communications and attachments for one or more support cases. Use the <code>afterTime</code> and <code>beforeTime</code> parameters to filter by date. You can use the <code>caseId</code> parameter to restrict the results to a specific case.</p> <p>Case data is available for 12 months after creation. If a case was created more than 12 months ago, a request for data might cause an error.</p> <p>You can use the <code>maxResults</code> and <code>nextToken</code> parameters to control the pagination of the results. Set <code>maxResults</code> to the number of cases that you want to display on each page, and use <code>nextToken</code> to specify the resumption of pagination.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      caseId: z.intersection(
        CaseIdSchema,
        z
          .any()
          .meta({
            description:
              'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
          }),
      ),
      beforeTime: z
        .intersection(
          BeforeTimeSchema,
          z
            .any()
            .meta({
              description:
                'The end date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
            }),
        )
        .exactOptional(),
      afterTime: z
        .intersection(
          AfterTimeSchema,
          z
            .any()
            .meta({
              description:
                'The start date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeCommunicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
