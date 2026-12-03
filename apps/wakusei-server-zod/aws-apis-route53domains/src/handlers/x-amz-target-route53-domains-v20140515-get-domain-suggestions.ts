import { os } from '@orpc/server'
import {
  GetDomainSuggestionsRequestSchema,
  GetDomainSuggestionsResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515GetDomainSuggestions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions',
    description: 'The GetDomainSuggestions operation returns a list of suggested domain names.',
    successDescription: 'Success',
  })
  .input(GetDomainSuggestionsRequestSchema)
  .output(GetDomainSuggestionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
