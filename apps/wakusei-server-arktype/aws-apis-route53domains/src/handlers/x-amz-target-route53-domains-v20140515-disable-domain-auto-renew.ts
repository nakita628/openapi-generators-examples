import { os } from '@orpc/server'
import {
  DisableDomainAutoRenewRequestSchema,
  DisableDomainAutoRenewResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenew = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew',
    description:
      'This operation disables automatic renewal of domain registration for the specified domain.',
    successDescription: 'Success',
  })
  .input(DisableDomainAutoRenewRequestSchema)
  .output(DisableDomainAutoRenewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
