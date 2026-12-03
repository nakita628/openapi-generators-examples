import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResultSchema } from '../components'

export const postXAmzTargetSSMContactsTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.TagResource',
    description:
      'Tags a contact or escalation plan. You can tag only contacts and escalation plans in the first region of your replication set.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
