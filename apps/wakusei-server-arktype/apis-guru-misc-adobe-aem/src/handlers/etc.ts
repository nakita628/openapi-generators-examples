import { os } from '@orpc/server'
import { type } from 'arktype'

export const getEtcPackagesGroupNameVersionZip = os
  .route({ method: 'GET', path: '/etc/packages/{group}/{name}-{version}.zip', tags: ['sling'] })
  .input(type({ group: type('string'), name: type('string'), version: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2Json = os
  .route({
    method: 'GET',
    path: '/etc/packages/{group}/{name}-{version}.zip/jcr:content/vlt:definition/filter.tidy.2.json',
    tags: ['sling'],
  })
  .input(type({ group: type('string'), name: type('string'), version: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtcReplicationAgentsRunmode1Json = os
  .route({ method: 'GET', path: '/etc/replication/agents.{runmode}.-1.json', tags: ['sling'] })
  .input(type({ runmode: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtcReplicationAgentsRunmodeName = os
  .route({ method: 'GET', path: '/etc/replication/agents.{runmode}/{name}', tags: ['sling'] })
  .input(type({ runmode: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEtcReplicationAgentsRunmodeName = os
  .route({
    method: 'POST',
    path: '/etc/replication/agents.{runmode}/{name}',
    tags: ['sling'],
    successStatus: 201,
  })
  .input(
    type({
      runmode: type('string'),
      name: type('string'),
      'jcr:content/cq:distribute?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/cq:distribute@TypeHint?': type('string'),
      'jcr:content/cq:name?': type('string'),
      'jcr:content/cq:template?': type('string'),
      'jcr:content/enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'jcr:content/jcr:description?': type('string'),
      'jcr:content/jcr:lastModified?': type('string'),
      'jcr:content/jcr:lastModifiedBy?': type('string'),
      'jcr:content/jcr:mixinTypes?': type('string'),
      'jcr:content/jcr:title?': type('string'),
      'jcr:content/logLevel?': type('string'),
      'jcr:content/noStatusUpdate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/noVersioning?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/protocolConnectTimeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'jcr:content/protocolHTTPConnectionClosed?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/protocolHTTPExpired?': type('string'),
      'jcr:content/protocolHTTPHeaders?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'jcr:content/protocolHTTPHeaders@TypeHint?': type('string'),
      'jcr:content/protocolHTTPMethod?': type('string'),
      'jcr:content/protocolHTTPSRelaxed?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/protocolInterface?': type('string'),
      'jcr:content/protocolSocketTimeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'jcr:content/protocolVersion?': type('string'),
      'jcr:content/proxyNTLMDomain?': type('string'),
      'jcr:content/proxyNTLMHost?': type('string'),
      'jcr:content/proxyHost?': type('string'),
      'jcr:content/proxyPassword?': type('string'),
      'jcr:content/proxyPort?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'jcr:content/proxyUser?': type('string'),
      'jcr:content/queueBatchMaxSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'jcr:content/queueBatchMode?': type('string'),
      'jcr:content/queueBatchWaitTime?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'jcr:content/retryDelay?': type('string'),
      'jcr:content/reverseReplication?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/serializationType?': type('string'),
      'jcr:content/sling:resourceType?': type('string'),
      'jcr:content/ssl?': type('string'),
      'jcr:content/transportNTLMDomain?': type('string'),
      'jcr:content/transportNTLMHost?': type('string'),
      'jcr:content/transportPassword?': type('string'),
      'jcr:content/transportUri?': type('string'),
      'jcr:content/transportUser?': type('string'),
      'jcr:content/triggerDistribute?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/triggerModified?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/triggerOnOffTime?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/triggerReceive?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/triggerSpecific?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/userId?': type('string'),
      'jcr:primaryType?': type('string'),
      ':operation?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEtcReplicationAgentsRunmodeName = os
  .route({
    method: 'DELETE',
    path: '/etc/replication/agents.{runmode}/{name}',
    tags: ['sling'],
    successStatus: 204,
  })
  .input(type({ runmode: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEtcTruststore = os
  .route({ method: 'POST', path: '/etc/truststore', tags: ['sling'], successStatus: 201 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtcTruststoreTruststoreP12 = os
  .route({ method: 'GET', path: '/etc/truststore/truststore.p12', tags: ['sling'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
