import { os } from '@orpc/server'
import { UpdateTagsForDomainRequestSchema, UpdateTagsForDomainResponseSchema } from '../components'

export const postXAmzTargetRoute53DomainsV20140515UpdateTagsForDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain',
    description:
      '<p>This operation adds or updates tags for a specified domain.</p> <p>All tag operations are eventually consistent; subsequent operations might not immediately represent all issued operations.</p>',
    successDescription: 'Success',
  })
  .input(UpdateTagsForDomainRequestSchema)
  .output(UpdateTagsForDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
