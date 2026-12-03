import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      autnumId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      domainName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      entityId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      ipId: type('string'),
      ipId1: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      nameserverId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(RdapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
