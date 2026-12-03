import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTargetsForPolicyResponseSchema, PolicyIdSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy',
    description:
      "<p>Lists all the roots, organizational units (OUs), and accounts that the specified policy is attached to.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      PolicyId: z.intersection(
        PolicyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier (ID) of the policy whose attachments you want to know.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
          }),
      ),
    }),
  )
  .output(ListTargetsForPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
