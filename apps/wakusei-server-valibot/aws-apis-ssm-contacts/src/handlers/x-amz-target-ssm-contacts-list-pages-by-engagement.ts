import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListPagesByEngagementResultSchema, SsmContactsArnSchema } from '../components'

export const postXAmzTargetSSMContactsListPagesByEngagement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListPagesByEngagement',
    description: 'Lists the engagements to contact channels that occurred by engaging a contact.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      EngagementId: v.intersect([
        SsmContactsArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the engagement.')),
      ]),
    }),
  )
  .output(ListPagesByEngagementResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
