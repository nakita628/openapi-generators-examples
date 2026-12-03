import { os } from '@orpc/server'
import * as z from 'zod'
import { CreateAccountStatesSchema, ListCreateAccountStatusResponseSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus',
    description:
      "<p>Lists the account creation requests that match the specified status that is currently being tracked for the organization.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      States: z
        .intersection(
          CreateAccountStatesSchema,
          z
            .any()
            .meta({
              description:
                "A list of one or more states that you want included in the response. If this parameter isn't present, all requests are included in the response.",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListCreateAccountStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
