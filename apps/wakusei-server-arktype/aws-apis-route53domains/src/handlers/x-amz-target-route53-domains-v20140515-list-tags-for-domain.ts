import { os } from '@orpc/server'
import { ListTagsForDomainRequestSchema, ListTagsForDomainResponseSchema } from '../components'

export const postXAmzTargetRoute53DomainsV20140515ListTagsForDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain',
    description:
      '<p>This operation returns all of the tags that are associated with the specified domain.</p> <p>All tag operations are eventually consistent; subsequent operations might not immediately represent all issued operations.</p>',
    successDescription: 'Success',
  })
  .input(ListTagsForDomainRequestSchema)
  .output(ListTagsForDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
