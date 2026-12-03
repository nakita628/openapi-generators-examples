import { os } from '@orpc/server'
import { CreateDomainRequestSchema, CreateDomainResultSchema } from '../components'

export const postXAmzTargetLightsail20161128CreateDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateDomain',
    description:
      '<p>Creates a domain resource for the specified domain (e.g., example.com).</p> <p>The <code>create domain</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateDomainRequestSchema)
  .output(CreateDomainResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
