import { os } from '@orpc/server'
import {
  IPSchema,
  IPsCancelWarmupRequestSchema,
  IPsCheckCustomDnsRequestSchema,
  IPsCheckCustomDnsResponseSchema,
  IPsCreatePoolRequestSchema,
  IPsDeletePoolRequestSchema,
  IPsDeletePoolResponseSchema,
  IPsDeleteRequestSchema,
  IPsDeleteResponseSchema,
  IPsInfoRequestSchema,
  IPsListPoolsRequestSchema,
  IPsListPoolsResponseSchema,
  IPsListRequestSchema,
  IPsListResponseSchema,
  IPsPoolInfoRequestSchema,
  IPsPoolSchema,
  IPsProvisionRequestSchema,
  IPsProvisionResponseSchema,
  IPsSetCustomDnsRequestSchema,
  IPsSetPoolRequestSchema,
  IPsStartWarmupRequestSchema,
} from '../components'

export const postIpsList = os
  .route({
    method: 'POST',
    path: '/ips/list',
    tags: ['IPs'],
    summary: 'List dedicated IPs',
    description: 'Lists your dedicated IPs.',
    successDescription: 'Success',
  })
  .input(IPsListRequestSchema)
  .output(IPsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsInfo = os
  .route({
    method: 'POST',
    path: '/ips/info',
    tags: ['IPs'],
    summary: 'Get dedicated IP information',
    description: 'Retrieves information about a single dedicated IP.',
    successDescription: 'Success',
  })
  .input(IPsInfoRequestSchema)
  .output(IPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsProvision = os
  .route({
    method: 'POST',
    path: '/ips/provision',
    tags: ['IPs'],
    summary: 'Request dedicated IP provisioning',
    description:
      'Requests an additional dedicated IP for your account. Accounts may have one outstanding request at any time, and provisioning requests are processed within 24 hours.',
    successDescription: 'Success',
  })
  .input(IPsProvisionRequestSchema)
  .output(IPsProvisionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsStartWarmup = os
  .route({
    method: 'POST',
    path: '/ips/start-warmup',
    tags: ['IPs'],
    summary: 'Start IP warmup process',
    description:
      'Begins the warmup process for a dedicated IP. During the warmup process, Mandrill will gradually increase the percentage of your mail that is sent over the warming-up IP, over a period of roughly 30 days. The rest of your mail will be sent over shared IPs or other dedicated IPs in the same pool.',
    successDescription: 'Success',
  })
  .input(IPsStartWarmupRequestSchema)
  .output(IPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsCancelWarmup = os
  .route({
    method: 'POST',
    path: '/ips/cancel-warmup',
    tags: ['IPs'],
    summary: 'Cancel IP warmup process',
    description: 'Cancels the warmup process for a dedicated IP.',
    successDescription: 'Success',
  })
  .input(IPsCancelWarmupRequestSchema)
  .output(IPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsSetPool = os
  .route({
    method: 'POST',
    path: '/ips/set-pool',
    tags: ['IPs'],
    summary: 'Move IP to different pool',
    description: 'Moves a dedicated IP to a different pool.',
    successDescription: 'Success',
  })
  .input(IPsSetPoolRequestSchema)
  .output(IPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsDelete = os
  .route({
    method: 'POST',
    path: '/ips/delete',
    tags: ['IPs'],
    summary: 'Delete dedicated IP',
    description: 'Deletes a dedicated IP. This is permanent and cannot be undone.',
    successDescription: 'Success',
  })
  .input(IPsDeleteRequestSchema)
  .output(IPsDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsListPools = os
  .route({
    method: 'POST',
    path: '/ips/list-pools',
    tags: ['IPs'],
    summary: 'List dedicated IP pools',
    description: 'Lists your dedicated IP pools.',
    successDescription: 'Success',
  })
  .input(IPsListPoolsRequestSchema)
  .output(IPsListPoolsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsPoolInfo = os
  .route({
    method: 'POST',
    path: '/ips/pool-info',
    tags: ['IPs'],
    summary: 'Get pool information',
    description: 'Describes a single dedicated IP pool.',
    successDescription: 'Success',
  })
  .input(IPsPoolInfoRequestSchema)
  .output(IPsPoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsCreatePool = os
  .route({
    method: 'POST',
    path: '/ips/create-pool',
    tags: ['IPs'],
    summary: 'Create dedicated IP pool',
    description:
      'Creates a pool and returns it. If a pool already exists with this name, no action will be performed.',
    successDescription: 'Success',
  })
  .input(IPsCreatePoolRequestSchema)
  .output(IPsPoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsDeletePool = os
  .route({
    method: 'POST',
    path: '/ips/delete-pool',
    tags: ['IPs'],
    summary: 'Delete dedicated IP pool',
    description:
      'Deletes a pool. A pool must be empty before you can delete it, and you cannot delete your default pool.',
    successDescription: 'Success',
  })
  .input(IPsDeletePoolRequestSchema)
  .output(IPsDeletePoolResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsCheckCustomDns = os
  .route({
    method: 'POST',
    path: '/ips/check-custom-dns',
    tags: ['IPs'],
    summary: 'Test custom DNS configuration',
    description:
      'Tests whether a domain name is valid for use as the custom reverse DNS for a dedicated IP.',
    successDescription: 'Success',
  })
  .input(IPsCheckCustomDnsRequestSchema)
  .output(IPsCheckCustomDnsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpsSetCustomDns = os
  .route({
    method: 'POST',
    path: '/ips/set-custom-dns',
    tags: ['IPs'],
    summary: 'Configure custom DNS for IP',
    description: 'Configures the custom DNS name for a dedicated IP.',
    successDescription: 'Success',
  })
  .input(IPsSetCustomDnsRequestSchema)
  .output(IPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
