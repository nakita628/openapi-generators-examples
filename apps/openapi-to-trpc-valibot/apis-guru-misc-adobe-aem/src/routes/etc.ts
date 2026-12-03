import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const etcRouter = t.router({
  getEtcPackagesGroupNameVersionZip: t.procedure
    .input(v.object({ group: v.string(), name: v.string(), version: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2Json: t.procedure
    .input(v.object({ group: v.string(), name: v.string(), version: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtcReplicationAgentsRunmode1Json: t.procedure
    .input(v.object({ runmode: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtcReplicationAgentsRunmodeName: t.procedure
    .input(v.object({ runmode: v.string(), name: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEtcReplicationAgentsRunmodeName: t.procedure
    .input(
      v.object({
        runmode: v.string(),
        name: v.string(),
        'jcr:content/cq:distribute': v.optional(v.boolean()),
        'jcr:content/cq:distribute@TypeHint': v.optional(v.string()),
        'jcr:content/cq:name': v.optional(v.string()),
        'jcr:content/cq:template': v.optional(v.string()),
        'jcr:content/enabled': v.optional(v.boolean()),
        'jcr:content/jcr:description': v.optional(v.string()),
        'jcr:content/jcr:lastModified': v.optional(v.string()),
        'jcr:content/jcr:lastModifiedBy': v.optional(v.string()),
        'jcr:content/jcr:mixinTypes': v.optional(v.string()),
        'jcr:content/jcr:title': v.optional(v.string()),
        'jcr:content/logLevel': v.optional(v.string()),
        'jcr:content/noStatusUpdate': v.optional(v.boolean()),
        'jcr:content/noVersioning': v.optional(v.boolean()),
        'jcr:content/protocolConnectTimeout': v.optional(v.number()),
        'jcr:content/protocolHTTPConnectionClosed': v.optional(v.boolean()),
        'jcr:content/protocolHTTPExpired': v.optional(v.string()),
        'jcr:content/protocolHTTPHeaders': v.optional(v.array(v.string())),
        'jcr:content/protocolHTTPHeaders@TypeHint': v.optional(v.string()),
        'jcr:content/protocolHTTPMethod': v.optional(v.string()),
        'jcr:content/protocolHTTPSRelaxed': v.optional(v.boolean()),
        'jcr:content/protocolInterface': v.optional(v.string()),
        'jcr:content/protocolSocketTimeout': v.optional(v.number()),
        'jcr:content/protocolVersion': v.optional(v.string()),
        'jcr:content/proxyNTLMDomain': v.optional(v.string()),
        'jcr:content/proxyNTLMHost': v.optional(v.string()),
        'jcr:content/proxyHost': v.optional(v.string()),
        'jcr:content/proxyPassword': v.optional(v.string()),
        'jcr:content/proxyPort': v.optional(v.number()),
        'jcr:content/proxyUser': v.optional(v.string()),
        'jcr:content/queueBatchMaxSize': v.optional(v.number()),
        'jcr:content/queueBatchMode': v.optional(v.string()),
        'jcr:content/queueBatchWaitTime': v.optional(v.number()),
        'jcr:content/retryDelay': v.optional(v.string()),
        'jcr:content/reverseReplication': v.optional(v.boolean()),
        'jcr:content/serializationType': v.optional(v.string()),
        'jcr:content/sling:resourceType': v.optional(v.string()),
        'jcr:content/ssl': v.optional(v.string()),
        'jcr:content/transportNTLMDomain': v.optional(v.string()),
        'jcr:content/transportNTLMHost': v.optional(v.string()),
        'jcr:content/transportPassword': v.optional(v.string()),
        'jcr:content/transportUri': v.optional(v.string()),
        'jcr:content/transportUser': v.optional(v.string()),
        'jcr:content/triggerDistribute': v.optional(v.boolean()),
        'jcr:content/triggerModified': v.optional(v.boolean()),
        'jcr:content/triggerOnOffTime': v.optional(v.boolean()),
        'jcr:content/triggerReceive': v.optional(v.boolean()),
        'jcr:content/triggerSpecific': v.optional(v.boolean()),
        'jcr:content/userId': v.optional(v.string()),
        'jcr:primaryType': v.optional(v.string()),
        ':operation': v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEtcReplicationAgentsRunmodeName: t.procedure
    .input(v.object({ runmode: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEtcTruststore: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEtcTruststoreTruststoreP12: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
