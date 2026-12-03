import { os } from '@orpc/server'
import { UpdateDomainEntryRequestSchema, UpdateDomainEntryResultSchema } from '../components'

export const postXAmzTargetLightsail20161128UpdateDomainEntry = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry',
    description:
      '<p>Updates a domain recordset after it is created.</p> <p>The <code>update domain entry</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>domain name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateDomainEntryRequestSchema)
  .output(UpdateDomainEntryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
