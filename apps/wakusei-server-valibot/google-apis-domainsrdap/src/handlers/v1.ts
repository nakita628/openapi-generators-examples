import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      autnumId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      domainName: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      entityId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      ipId: v.string(),
      ipId1: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      nameserverId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(RdapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
