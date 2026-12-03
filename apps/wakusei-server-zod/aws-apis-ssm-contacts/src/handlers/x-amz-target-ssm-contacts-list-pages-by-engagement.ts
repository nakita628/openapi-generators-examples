import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPagesByEngagementResultSchema, SsmContactsArnSchema } from '../components'

export const postXAmzTargetSSMContactsListPagesByEngagement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListPagesByEngagement',
    description: 'Lists the engagements to contact channels that occurred by engaging a contact.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      EngagementId: z.intersection(
        SsmContactsArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the engagement.' }),
      ),
    }),
  )
  .output(ListPagesByEngagementResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
