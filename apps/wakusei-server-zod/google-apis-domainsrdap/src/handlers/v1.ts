import { os } from '@orpc/server'
import * as z from 'zod'
import { HttpBodySchema, RdapResponseSchema } from '../components'

export const getV1AutnumAutnumId = os
  .route({
    method: 'GET',
    path: '/v1/autnum/{autnumId}',
    tags: ['autnum'],
    description:
      'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      autnumId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(RdapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DomainDomainName = os
  .route({
    method: 'GET',
    path: '/v1/domain/{domainName}',
    tags: ['domain'],
    description: 'Look up RDAP information for a domain by name.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      domainName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(HttpBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Domains = os
  .route({
    method: 'GET',
    path: '/v1/domains',
    tags: ['v1'],
    description:
      'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(RdapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Entities = os
  .route({
    method: 'GET',
    path: '/v1/entities',
    tags: ['v1'],
    description:
      'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(RdapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EntityEntityId = os
  .route({
    method: 'GET',
    path: '/v1/entity/{entityId}',
    tags: ['entity'],
    description:
      'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      entityId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(RdapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Help = os
  .route({
    method: 'GET',
    path: '/v1/help',
    tags: ['v1'],
    description: 'Get help information for the RDAP API, including links to documentation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(HttpBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Ip = os
  .route({
    method: 'GET',
    path: '/v1/ip',
    tags: ['v1'],
    description:
      'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(HttpBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IpIpIdIpId1 = os
  .route({
    method: 'GET',
    path: '/v1/ip/{ipId}/{ipId1}',
    tags: ['ip'],
    description:
      'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      ipId: z.string(),
      ipId1: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(RdapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameserverNameserverId = os
  .route({
    method: 'GET',
    path: '/v1/nameserver/{nameserverId}',
    tags: ['nameserver'],
    description:
      'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      nameserverId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(RdapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Nameservers = os
  .route({
    method: 'GET',
    path: '/v1/nameservers',
    tags: ['v1'],
    description:
      'The RDAP API recognizes this command from the RDAP specification but does not support it. The response is a formatted 501 error.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(RdapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
