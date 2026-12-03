import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResultSchema } from '../components'

export const postXAmzTargetSSMContactsListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListTagsForResource',
    description: 'Lists the tags of an escalation plan or contact.',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
