import { os } from '@orpc/server'
import { CreateDomainEntryRequestSchema, CreateDomainEntryResultSchema } from '../components'

export const postXAmzTargetLightsail20161128CreateDomainEntry = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateDomainEntry',
    description:
      '<p>Creates one of the following domain name system (DNS) records in a domain DNS zone: Address (A), canonical name (CNAME), mail exchanger (MX), name server (NS), start of authority (SOA), service locator (SRV), or text (TXT).</p> <p>The <code>create domain entry</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>domain name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateDomainEntryRequestSchema)
  .output(CreateDomainEntryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
