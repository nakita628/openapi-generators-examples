import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { HttpBodySchema, RdapResponseSchema } from './components'

export const contract = {
  getV1AutnumAutnumId: oc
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
    .output(RdapResponseSchema),
  getV1DomainDomainName: oc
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
    .output(HttpBodySchema),
  getV1Domains: oc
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
    .output(RdapResponseSchema),
  getV1Entities: oc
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
    .output(RdapResponseSchema),
  getV1EntityEntityId: oc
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
    .output(RdapResponseSchema),
  getV1Help: oc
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
    .output(HttpBodySchema),
  getV1Ip: oc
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
    .output(HttpBodySchema),
  getV1IpIpIdIpId1: oc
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
    .output(RdapResponseSchema),
  getV1NameserverNameserverId: oc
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
    .output(RdapResponseSchema),
  getV1Nameservers: oc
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
    .output(RdapResponseSchema),
}
