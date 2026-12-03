import { os } from '@orpc/server'
import * as v from 'valibot'

export const getEtcPackagesGroupNameVersionZip = os
  .route({ method: 'GET', path: '/etc/packages/{group}/{name}-{version}.zip', tags: ['sling'] })
  .input(v.object({ group: v.string(), name: v.string(), version: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2Json = os
  .route({
    method: 'GET',
    path: '/etc/packages/{group}/{name}-{version}.zip/jcr:content/vlt:definition/filter.tidy.2.json',
    tags: ['sling'],
  })
  .input(v.object({ group: v.string(), name: v.string(), version: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtcReplicationAgentsRunmode1Json = os
  .route({ method: 'GET', path: '/etc/replication/agents.{runmode}.-1.json', tags: ['sling'] })
  .input(v.object({ runmode: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtcReplicationAgentsRunmodeName = os
  .route({ method: 'GET', path: '/etc/replication/agents.{runmode}/{name}', tags: ['sling'] })
  .input(v.object({ runmode: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEtcReplicationAgentsRunmodeName = os
  .route({
    method: 'POST',
    path: '/etc/replication/agents.{runmode}/{name}',
    tags: ['sling'],
    successStatus: 201,
  })
  .input(
    v.object({
      runmode: v.string(),
      name: v.string(),
      'jcr:content/cq:distribute': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'jcr:content/cq:distribute@TypeHint': v.optional(v.string()),
      'jcr:content/cq:name': v.optional(v.string()),
      'jcr:content/cq:template': v.optional(v.string()),
      'jcr:content/enabled': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'jcr:content/jcr:description': v.optional(v.string()),
      'jcr:content/jcr:lastModified': v.optional(v.string()),
      'jcr:content/jcr:lastModifiedBy': v.optional(v.string()),
      'jcr:content/jcr:mixinTypes': v.optional(v.string()),
      'jcr:content/jcr:title': v.optional(v.string()),
      'jcr:content/logLevel': v.optional(v.string()),
      'jcr:content/noStatusUpdate': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'jcr:content/noVersioning': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'jcr:content/protocolConnectTimeout': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'jcr:content/protocolHTTPConnectionClosed': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'jcr:content/protocolHTTPExpired': v.optional(v.string()),
      'jcr:content/protocolHTTPHeaders': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'jcr:content/protocolHTTPHeaders@TypeHint': v.optional(v.string()),
      'jcr:content/protocolHTTPMethod': v.optional(v.string()),
      'jcr:content/protocolHTTPSRelaxed': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'jcr:content/protocolInterface': v.optional(v.string()),
      'jcr:content/protocolSocketTimeout': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'jcr:content/protocolVersion': v.optional(v.string()),
      'jcr:content/proxyNTLMDomain': v.optional(v.string()),
      'jcr:content/proxyNTLMHost': v.optional(v.string()),
      'jcr:content/proxyHost': v.optional(v.string()),
      'jcr:content/proxyPassword': v.optional(v.string()),
      'jcr:content/proxyPort': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'jcr:content/proxyUser': v.optional(v.string()),
      'jcr:content/queueBatchMaxSize': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'jcr:content/queueBatchMode': v.optional(v.string()),
      'jcr:content/queueBatchWaitTime': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'jcr:content/retryDelay': v.optional(v.string()),
      'jcr:content/reverseReplication': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'jcr:content/serializationType': v.optional(v.string()),
      'jcr:content/sling:resourceType': v.optional(v.string()),
      'jcr:content/ssl': v.optional(v.string()),
      'jcr:content/transportNTLMDomain': v.optional(v.string()),
      'jcr:content/transportNTLMHost': v.optional(v.string()),
      'jcr:content/transportPassword': v.optional(v.string()),
      'jcr:content/transportUri': v.optional(v.string()),
      'jcr:content/transportUser': v.optional(v.string()),
      'jcr:content/triggerDistribute': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'jcr:content/triggerModified': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'jcr:content/triggerOnOffTime': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'jcr:content/triggerReceive': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'jcr:content/triggerSpecific': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'jcr:content/userId': v.optional(v.string()),
      'jcr:primaryType': v.optional(v.string()),
      ':operation': v.optional(v.string()),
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
  .input(v.object({ runmode: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEtcTruststore = os
  .route({ method: 'POST', path: '/etc/truststore', tags: ['sling'], successStatus: 201 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEtcTruststoreTruststoreP12 = os
  .route({ method: 'GET', path: '/etc/truststore/truststore.p12', tags: ['sling'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
