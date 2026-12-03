import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const etcRouter = t.router({
  getEtcPackagesGroupNameVersionZip: t.procedure
    .input(z.object({ group: z.string(), name: z.string(), version: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2Json: t.procedure
    .input(z.object({ group: z.string(), name: z.string(), version: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtcReplicationAgentsRunmode1Json: t.procedure
    .input(z.object({ runmode: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEtcReplicationAgentsRunmodeName: t.procedure
    .input(z.object({ runmode: z.string(), name: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEtcReplicationAgentsRunmodeName: t.procedure
    .input(
      z.object({
        runmode: z.string(),
        name: z.string(),
        'jcr:content/cq:distribute': z.boolean().exactOptional(),
        'jcr:content/cq:distribute@TypeHint': z.string().exactOptional(),
        'jcr:content/cq:name': z.string().exactOptional(),
        'jcr:content/cq:template': z.string().exactOptional(),
        'jcr:content/enabled': z.boolean().exactOptional(),
        'jcr:content/jcr:description': z.string().exactOptional(),
        'jcr:content/jcr:lastModified': z.string().exactOptional(),
        'jcr:content/jcr:lastModifiedBy': z.string().exactOptional(),
        'jcr:content/jcr:mixinTypes': z.string().exactOptional(),
        'jcr:content/jcr:title': z.string().exactOptional(),
        'jcr:content/logLevel': z.string().exactOptional(),
        'jcr:content/noStatusUpdate': z.boolean().exactOptional(),
        'jcr:content/noVersioning': z.boolean().exactOptional(),
        'jcr:content/protocolConnectTimeout': z.number().exactOptional(),
        'jcr:content/protocolHTTPConnectionClosed': z.boolean().exactOptional(),
        'jcr:content/protocolHTTPExpired': z.string().exactOptional(),
        'jcr:content/protocolHTTPHeaders': z.array(z.string()).exactOptional(),
        'jcr:content/protocolHTTPHeaders@TypeHint': z.string().exactOptional(),
        'jcr:content/protocolHTTPMethod': z.string().exactOptional(),
        'jcr:content/protocolHTTPSRelaxed': z.boolean().exactOptional(),
        'jcr:content/protocolInterface': z.string().exactOptional(),
        'jcr:content/protocolSocketTimeout': z.number().exactOptional(),
        'jcr:content/protocolVersion': z.string().exactOptional(),
        'jcr:content/proxyNTLMDomain': z.string().exactOptional(),
        'jcr:content/proxyNTLMHost': z.string().exactOptional(),
        'jcr:content/proxyHost': z.string().exactOptional(),
        'jcr:content/proxyPassword': z.string().exactOptional(),
        'jcr:content/proxyPort': z.number().exactOptional(),
        'jcr:content/proxyUser': z.string().exactOptional(),
        'jcr:content/queueBatchMaxSize': z.number().exactOptional(),
        'jcr:content/queueBatchMode': z.string().exactOptional(),
        'jcr:content/queueBatchWaitTime': z.number().exactOptional(),
        'jcr:content/retryDelay': z.string().exactOptional(),
        'jcr:content/reverseReplication': z.boolean().exactOptional(),
        'jcr:content/serializationType': z.string().exactOptional(),
        'jcr:content/sling:resourceType': z.string().exactOptional(),
        'jcr:content/ssl': z.string().exactOptional(),
        'jcr:content/transportNTLMDomain': z.string().exactOptional(),
        'jcr:content/transportNTLMHost': z.string().exactOptional(),
        'jcr:content/transportPassword': z.string().exactOptional(),
        'jcr:content/transportUri': z.string().exactOptional(),
        'jcr:content/transportUser': z.string().exactOptional(),
        'jcr:content/triggerDistribute': z.boolean().exactOptional(),
        'jcr:content/triggerModified': z.boolean().exactOptional(),
        'jcr:content/triggerOnOffTime': z.boolean().exactOptional(),
        'jcr:content/triggerReceive': z.boolean().exactOptional(),
        'jcr:content/triggerSpecific': z.boolean().exactOptional(),
        'jcr:content/userId': z.string().exactOptional(),
        'jcr:primaryType': z.string().exactOptional(),
        ':operation': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEtcReplicationAgentsRunmodeName: t.procedure
    .input(z.object({ runmode: z.string(), name: z.string() }))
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
