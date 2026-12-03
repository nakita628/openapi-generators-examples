import { os } from '@orpc/server'
import { DeleteTagsForDomainRequestSchema, DeleteTagsForDomainResponseSchema } from '../components'

export const postXAmzTargetRoute53DomainsV20140515DeleteTagsForDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain',
    description:
      '<p>This operation deletes the specified tags for a domain.</p> <p>All tag operations are eventually consistent; subsequent operations might not immediately represent all issued operations.</p>',
    successDescription: 'Success',
  })
  .input(DeleteTagsForDomainRequestSchema)
  .output(DeleteTagsForDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
