import { os } from '@orpc/server'
import { DeleteDomainEntryRequestSchema, DeleteDomainEntryResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DeleteDomainEntry = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry',
    description:
      '<p>Deletes a specific domain entry.</p> <p>The <code>delete domain entry</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>domain name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteDomainEntryRequestSchema)
  .output(DeleteDomainEntryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
