import { os } from '@orpc/server'
import { DeleteDomainRequestSchema, DeleteDomainResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DeleteDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteDomain',
    description:
      '<p>Deletes the specified domain recordset and all of its domain records.</p> <p>The <code>delete domain</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>domain name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteDomainRequestSchema)
  .output(DeleteDomainResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
