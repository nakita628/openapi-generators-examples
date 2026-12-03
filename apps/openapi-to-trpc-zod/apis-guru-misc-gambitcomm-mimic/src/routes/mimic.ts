import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccessEntrySchema,
  AgentStateSchema,
  ConfigCOAPSchema,
  ConfigDHCPSchema,
  ConfigIPMISchema,
  ConfigMQTTSchema,
  ConfigNETFLOWSchema,
  ConfigPROXYSchema,
  ConfigSFLOWSchema,
  ConfigSNMPTCPSchema,
  ConfigSNMPv3Schema,
  ConfigSSHSchema,
  ConfigSYSLOGSchema,
  ConfigTELNETSchema,
  ConfigTFTPSchema,
  ConfigTODSchema,
  ConfigWEBSchema,
  IPAliasSchema,
  IPSourceSchema,
  TelnetUserSchema,
  TimerScriptSchema,
  TrapDestSchema,
  TripletSchema,
} from '../components'

const t = initTRPC.create()

export const mimicRouter = t.router({
  postMimicAccessAddUserAgentsMask: t.procedure
    .input(z.object({ user: z.string(), agents: z.string(), mask: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAccessDelUser: t.procedure
    .input(z.object({ user: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAccessGetAcldb: t.procedure.output(z.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicAccessGetAdmindir: t.procedure.output(z.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicAccessGetAdminuser: t.procedure.output(z.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicAccessGetEnabled: t.procedure.output(z.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicAccessList: t.procedure.output(z.array(AccessEntrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMimicAccessLoadFilename: t.procedure
    .input(z.object({ filename: z.string() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAccessSaveFilename: t.procedure
    .input(z.object({ filename: z.string() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAccessSetAcldbDatabaseName: t.procedure
    .input(z.object({ databaseName: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAccessSetEnabledEnabledOrNot: t.procedure
    .input(z.object({ enabledOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumAddIP: t.procedure
    .input(
      z.object({
        agentNum: z.int32(),
        IP: z.string(),
        body: z.array(TripletSchema).meta({ description: 'Triplet array' }),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumFromAddIPPort: t.procedure
    .input(z.object({ agentNum: z.int32(), IP: z.string(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumFromDeleteIPPort: t.procedure
    .input(z.object({ agentNum: z.int32(), IP: z.string(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumFromList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(IPSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetChanged: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetConfigChanged: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetDelay: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetDrops: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetHost: t.procedure
    .input(z.object({ agentNum: z.int() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetInformTimeout: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetInterface: t.procedure
    .input(z.object({ agentNum: z.int() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetMask: t.procedure
    .input(z.object({ agentNum: z.int() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetMibs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(TripletSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetNumStarts: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetOiddir: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetOwner: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetPdusize: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetPort: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetPrivdir: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetProtocol: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetRead: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetScen: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetSim: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetStart: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetState: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetStateChanged: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetValidate: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetWrite: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumHalt: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumIpaliasAddIPPortMaskInterface: t.procedure
    .input(
      z.object({
        agentNum: z.int32(),
        IP: z.string(),
        port: z.int32(),
        mask: z.string(),
        interface: z.string(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumIpaliasDeleteIPPort: t.procedure
    .input(z.object({ agentNum: z.int32(), IP: z.string(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumIpaliasList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(IPAliasSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumIpaliasStartIPPort: t.procedure
    .input(z.object({ agentNum: z.int32(), IP: z.string(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumIpaliasStatusIPPort: t.procedure
    .input(z.object({ agentNum: z.int32(), IP: z.string(), port: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumIpaliasStopIPPort: t.procedure
    .input(z.object({ agentNum: z.int32(), IP: z.string(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumPause: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgCoapGetArgs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgCoapGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigCOAPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgCoapGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgCoapGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigCOAPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgCoapSetConfigArgumentValue: t.procedure
    .input(z.object({ agentNum: z.int32(), argument: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgCoapSetTraceEnableOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), enableOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpGetArgs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigDHCPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigDHCPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpParams: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgDhcpSetConfigArgumentValue: t.procedure
    .input(z.object({ agentNum: z.int32(), argument: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgDhcpSetTraceEnableOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), enableOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetArgs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigIPMISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigIPMISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetAttr: t.procedure
    .input(z.object({ agentNum: z.int32(), attr: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgIpmiSetConfigArgumentValue: t.procedure
    .input(z.object({ agentNum: z.int32(), argument: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgIpmiSetTraceEnableOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), enableOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgIpmiSetAttrValue: t.procedure
    .input(z.object({ agentNum: z.int32(), attr: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientGetProtstate: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientGetState: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientMessageCard: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientMessageGetMsgNumAttr: t.procedure
    .input(z.object({ agentNum: z.int32(), msgNum: z.int32(), attr: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientMessageSetMsgNumAttrValue: t.procedure
    .input(
      z.object({ agentNum: z.int32(), msgNum: z.int32(), attr: z.string(), value: z.string() }),
    )
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientResubscribeSubNum: t.procedure
    .input(z.object({ agentNum: z.int32(), subNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientRuntimeAbort: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientRuntimeConnect: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientRuntimeDisconnect: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetBrokerBrokerAddr: t.procedure
    .input(z.object({ agentNum: z.int32(), brokerAddr: z.string() }))
    .output(z.array(z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetCleansessionCleanOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), cleanOrNot: z.int32() }))
    .output(z.array(z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetClientidClientID: t.procedure
    .input(z.object({ agentNum: z.int32(), clientID: z.string() }))
    .output(z.array(z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetKeepaliveAliveTime: t.procedure
    .input(z.object({ agentNum: z.int32(), aliveTime: z.int32() }))
    .output(z.array(z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetOnDisconnectAction: t.procedure
    .input(z.object({ agentNum: z.int32(), action: z.string() }))
    .output(z.array(z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetPasswordPassword: t.procedure
    .input(z.object({ agentNum: z.int32(), password: z.string() }))
    .output(z.array(z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetPortPort: t.procedure
    .input(z.object({ agentNum: z.int32(), port: z.string() }))
    .output(z.array(z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetUsernameUsername: t.procedure
    .input(z.object({ agentNum: z.int32(), username: z.string() }))
    .output(z.array(z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetWillmsgMsg: t.procedure
    .input(z.object({ agentNum: z.int32(), msg: z.string() }))
    .output(z.array(z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetWillqosQos: t.procedure
    .input(z.object({ agentNum: z.int32(), qos: z.string() }))
    .output(z.array(z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetWillretainRetain: t.procedure
    .input(z.object({ agentNum: z.int32(), retain: z.string() }))
    .output(z.array(z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetWilltopicTopic: t.procedure
    .input(z.object({ agentNum: z.int32(), topic: z.string() }))
    .output(z.array(z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientSubscribeCard: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientSubscribeGetSubNumAttr: t.procedure
    .input(z.object({ agentNum: z.int32(), subNum: z.int32(), attr: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSubscribeSetSubNumAttrValue: t.procedure
    .input(
      z.object({ agentNum: z.int32(), subNum: z.int32(), attr: z.string(), value: z.string() }),
    )
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientUnsubscribeSubNum: t.procedure
    .input(z.object({ agentNum: z.int32(), subNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttGetArgs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigMQTTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigMQTTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttSetConfigArgumentValue: t.procedure
    .input(z.object({ agentNum: z.int32(), argument: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttSetTraceEnableOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), enableOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowFlowChangeDfsIntervalInterval: t.procedure
    .input(z.object({ agentNum: z.int32(), interval: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowFlowChangeTfsIntervalInterval: t.procedure
    .input(z.object({ agentNum: z.int32(), interval: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowFlowChangeFlowsetUidFieldNumAttrValue: t.procedure
    .input(
      z.object({
        agentNum: z.int32(),
        'flowset-uid': z.int32(),
        'field-num': z.int32(),
        attr: z.string(),
        value: z.string(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowFlowList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowGetArgs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigNETFLOWSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigNETFLOWSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowHalt: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowReload: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowResume: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowSetCollectorCollectorIP: t.procedure
    .input(z.object({ agentNum: z.int32(), collectorIP: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowSetConfigArgumentValue: t.procedure
    .input(z.object({ agentNum: z.int32(), argument: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowSetFilenameFileName: t.procedure
    .input(z.object({ agentNum: z.int32(), fileName: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowSetTraceEnableOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), enableOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyGetArgs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigPROXYSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigPROXYSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgProxyPortAddPortTargetTargetPort: t.procedure
    .input(
      z.object({ agentNum: z.int32(), port: z.int32(), target: z.string(), targetPort: z.int32() }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyPortIsStartedPort: t.procedure
    .input(z.object({ agentNum: z.int32(), port: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyPortList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgProxyPortRemovePort: t.procedure
    .input(z.object({ agentNum: z.int32(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgProxyPortStartPort: t.procedure
    .input(z.object({ agentNum: z.int32(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgProxyPortStopPort: t.procedure
    .input(z.object({ agentNum: z.int32(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgProxySetConfigArgumentValue: t.procedure
    .input(z.object({ agentNum: z.int32(), argument: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgProxySetTraceEnableOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), enableOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSflowGetArgs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSflowGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigSFLOWSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSflowGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSflowGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigSFLOWSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowHalt: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowReload: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowResume: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowSetConfigArgumentValue: t.procedure
    .input(z.object({ agentNum: z.int32(), argument: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowSetTraceEnableOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), enableOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpGetArgs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigSNMPTCPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigSNMPTCPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasDisableIpaddressPort: t.procedure
    .input(z.object({ agentNum: z.int32(), ipaddress: z.string(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasEnableIpaddressPort: t.procedure
    .input(z.object({ agentNum: z.int32(), ipaddress: z.string(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasIsenabledIpaddressPort: t.procedure
    .input(z.object({ agentNum: z.int32(), ipaddress: z.string(), port: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(IPAliasSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmptcpSetConfigArgumentValue: t.procedure
    .input(z.object({ agentNum: z.int32(), argument: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmptcpSetTraceEnableOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), enableOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSnmpv3AccessAddGroupNamePrefixSecurityModelSecurityLevelContextMatchReadViewWriteViewNotifyView:
    t.procedure
      .input(
        z.object({
          agentNum: z.int32(),
          groupName: z.string(),
          prefix: z.string(),
          securityModel: z.string(),
          securityLevel: z.string(),
          contextMatch: z.string(),
          readView: z.string(),
          writeView: z.string(),
          notifyView: z.string(),
        }),
      )
      .output(z.string())
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessClear: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessDelAccessName: t.procedure
    .input(z.object({ agentNum: z.int32(), accessName: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3AccessList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigSNMPv3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetContextEngineid: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineboots: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineid: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginetime: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSnmpv3GroupAddGroupNameSecurityModelSecurityName: t.procedure
    .input(
      z.object({
        agentNum: z.int32(),
        groupName: z.string(),
        securityModel: z.string(),
        securityName: z.string(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupClear: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupDelGroupName: t.procedure
    .input(z.object({ agentNum: z.int32(), groupName: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GroupList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3SetConfigParameterValue: t.procedure
    .input(z.object({ agentNum: z.int32(), parameter: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSnmpv3UserAddUserNameSecurityNameAuthProtocolAuthKeyPrivProtocolPrivKey:
    t.procedure
      .input(
        z.object({
          agentNum: z.int32(),
          userName: z.string(),
          securityName: z.string(),
          authProtocol: z.string(),
          authKey: z.string(),
          privProtocol: z.string(),
          privKey: z.string(),
        }),
      )
      .output(z.string())
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3UserClear: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3UserDelUserName: t.procedure
    .input(z.object({ agentNum: z.int32(), userName: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3UserList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3UsmSave: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveasFilename: t.procedure
    .input(z.object({ agentNum: z.int32(), filename: z.string() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3VacmSave: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveasFilename: t.procedure
    .input(z.object({ agentNum: z.int32(), filename: z.string() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSnmpv3ViewAddViewNameViewTypeSubtreeMask: t.procedure
    .input(
      z.object({
        agentNum: z.int32(),
        viewName: z.string(),
        viewType: z.string(),
        subtree: z.string(),
        mask: z.string(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewClear: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewDelViewName: t.procedure
    .input(z.object({ agentNum: z.int32(), viewName: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3ViewList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshGetArgs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigSSHSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigSSHSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSshIpaliasDisableIpaddressPort: t.procedure
    .input(z.object({ agentNum: z.int32(), ipaddress: z.string(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSshIpaliasEnableIpaddressPort: t.procedure
    .input(z.object({ agentNum: z.int32(), ipaddress: z.string(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshIpaliasIsenabledIpaddressPort: t.procedure
    .input(z.object({ agentNum: z.int32(), ipaddress: z.string(), port: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshIpaliasList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(IPAliasSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSshSetConfigArgumentValue: t.procedure
    .input(z.object({ agentNum: z.int32(), argument: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSshSetTraceEnableOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), enableOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetArgs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigSYSLOGSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigSYSLOGSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetAttr: t.procedure
    .input(z.object({ agentNum: z.int32(), attr: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSyslogSendPri: t.procedure
    .input(
      z.object({
        agentNum: z.int32(),
        pri: z.int32(),
        hostname: z.string().exactOptional(),
        message: z.string().exactOptional(),
        separator: z.string().exactOptional(),
        sequence: z.string().exactOptional(),
        timestamp: z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSyslogSetConfigArgumentValue: t.procedure
    .input(z.object({ agentNum: z.int32(), argument: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSyslogSetTraceEnableOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), enableOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSyslogSetAttrValue: t.procedure
    .input(z.object({ agentNum: z.int32(), attr: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetConnectionLogonConnectionIDUserPassword: t.procedure
    .input(
      z.object({
        agentNum: z.int32(),
        connectionID: z.int32(),
        user: z.string(),
        password: z.string(),
      }),
    )
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetConnectionRequestConnectionIDCommand: t.procedure
    .input(z.object({ agentNum: z.int32(), connectionID: z.int32(), command: z.string() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetConnectionSignalConnectionIDSignalName: t.procedure
    .input(z.object({ agentNum: z.int32(), connectionID: z.int32(), signalName: z.string() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetGetArgs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigTELNETSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigTELNETSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetIpaliasDisableIpaddressPort: t.procedure
    .input(z.object({ agentNum: z.int32(), ipaddress: z.string(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetIpaliasEnableIpaddressPort: t.procedure
    .input(z.object({ agentNum: z.int32(), ipaddress: z.string(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetIpaliasIsenabledIpaddressPort: t.procedure
    .input(z.object({ agentNum: z.int32(), ipaddress: z.string(), port: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetIpaliasList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(IPAliasSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetConnections: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetKeymap: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetRulesdb: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetState: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetUserdb: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetUsers: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(TelnetUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetSetConfigArgumentValue: t.procedure
    .input(z.object({ agentNum: z.int32(), argument: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetSetTraceEnableOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), enableOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpGetArgs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigTFTPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigTFTPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgTftpSessionReadServerSrcfile: t.procedure
    .input(z.object({ agentNum: z.int32(), srcfile: z.string() }))
    .output(z.array(z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgTftpSessionWriteServerSrcfile: t.procedure
    .input(z.object({ agentNum: z.int32(), srcfile: z.string() }))
    .output(z.array(z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSetConfigArgumentValue: t.procedure
    .input(z.object({ agentNum: z.int32(), argument: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSetTraceEnableOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), enableOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpSessionIDGetParameter: t.procedure
    .input(z.object({ agentNum: z.int32(), sessionID: z.string(), parameter: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSessionIDSetParameterValue: t.procedure
    .input(
      z.object({
        agentNum: z.int32(),
        sessionID: z.string(),
        parameter: z.string(),
        value: z.string(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSessionIDStart: t.procedure
    .input(z.object({ agentNum: z.int32(), sessionID: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpSessionIDStatus: t.procedure
    .input(z.object({ agentNum: z.int32(), sessionID: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSessionIDStop: t.procedure
    .input(z.object({ agentNum: z.int32(), sessionID: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGetArgs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigTODSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigTODSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGettimeServerServerAddrPortPortNumScriptScriptNameTimeoutTimeSecRetriesNumRetries:
    t.procedure
      .input(
        z.object({
          agentNum: z.int32(),
          serverAddr: z.string(),
          portNum: z.int32(),
          scriptName: z.string(),
          timeSec: z.int32(),
          numRetries: z.int32(),
        }),
      )
      .output(z.array(z.string()))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putMimicAgentAgentNumProtocolMsgTodSetConfigArgumentValue: t.procedure
    .input(z.object({ agentNum: z.int32(), argument: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTodSetTraceEnableOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), enableOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebGetArgs: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigWEBSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebGetStatistics: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.int32()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebGetTrace: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(ConfigWEBSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgWebPortAddPort: t.procedure
    .input(z.object({ agentNum: z.int32(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebPortExistsPort: t.procedure
    .input(z.object({ agentNum: z.int32(), port: z.int32() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgWebPortRemovePort: t.procedure
    .input(z.object({ agentNum: z.int32(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebPortSetPortProtocolVersion: t.procedure
    .input(
      z.object({ agentNum: z.int32(), port: z.int32(), protocol: z.string(), version: z.string() }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebPortStartPort: t.procedure
    .input(z.object({ agentNum: z.int32(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebPortStopPort: t.procedure
    .input(z.object({ agentNum: z.int32(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebSetConfigArgumentValue: t.procedure
    .input(z.object({ agentNum: z.int32(), argument: z.string(), value: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebSetTraceEnableOrNot: t.procedure
    .input(z.object({ agentNum: z.int32(), enableOrNot: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolProtGetConfig: t.procedure
    .input(z.object({ agentNum: z.int32(), prot: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumReload: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumRemove: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumResume: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSave: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetDelayDelay: t.procedure
    .input(z.object({ agentNum: z.int32(), delay: z.int32() }))
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetDropsDrops: t.procedure
    .input(z.object({ agentNum: z.int32(), drops: z.int32() }))
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetHostHost: t.procedure
    .input(z.object({ agentNum: z.int(), host: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetInformTimeoutInformTimeout: t.procedure
    .input(z.object({ agentNum: z.int32(), inform_timeout: z.int32() }))
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetInterfaceInterface: t.procedure
    .input(z.object({ agentNum: z.int(), interface: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetMaskMask: t.procedure
    .input(z.object({ agentNum: z.int(), mask: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetMibs: t.procedure
    .input(
      z.object({
        agentNum: z.int32(),
        body: z.array(TripletSchema).meta({ description: 'Triplet array' }),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetOiddirOiddir: t.procedure
    .input(z.object({ agentNum: z.int32(), oiddir: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetOwnerOwner: t.procedure
    .input(z.object({ agentNum: z.int32(), owner: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetPdusizePdusize: t.procedure
    .input(z.object({ agentNum: z.int32(), pdusize: z.int32() }))
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetPortPort: t.procedure
    .input(z.object({ agentNum: z.int32(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetPrivdirPrivdir: t.procedure
    .input(z.object({ agentNum: z.int32(), privdir: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetProtocol: t.procedure
    .input(
      z.object({
        agentNum: z.int32(),
        body: z.array(z.string().meta({ description: 'Protocol string' })),
      }),
    )
    .output(z.array(z.int()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetReadRead: t.procedure
    .input(z.object({ agentNum: z.int32(), read: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetStartStart: t.procedure
    .input(z.object({ agentNum: z.int32(), start: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetTraceTrace: t.procedure
    .input(z.object({ agentNum: z.int32(), trace: z.int32() }))
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetValidateValidate: t.procedure
    .input(z.object({ agentNum: z.int32(), validate: z.int32() }))
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetWriteWrite: t.procedure
    .input(z.object({ agentNum: z.int32(), write: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStart: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStop: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStoreCopyOtherAgent: t.procedure
    .input(z.object({ agentNum: z.int32(), otherAgent: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumStoreExistsVar: t.procedure
    .input(z.object({ agentNum: z.int32(), var: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumStoreGetVar: t.procedure
    .input(z.object({ agentNum: z.int32(), var: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumStoreList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStoreLreplaceVarIndex: t.procedure
    .input(z.object({ agentNum: z.int32(), var: z.string(), index: z.int32(), body: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumStorePersistsVar: t.procedure
    .input(z.object({ agentNum: z.int32(), var: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStoreSetVarPersist: t.procedure
    .input(z.object({ agentNum: z.int32(), var: z.string(), persist: z.int32(), body: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStoreUnsetVar: t.procedure
    .input(z.object({ agentNum: z.int32(), var: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumTimerScriptAddScriptIntervalArg: t.procedure
    .input(
      z.object({ agentNum: z.int32(), script: z.string(), interval: z.int32(), arg: z.string() }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumTimerScriptDeleteScriptIntervalArg: t.procedure
    .input(
      z.object({ agentNum: z.int32(), script: z.string(), interval: z.int32(), arg: z.string() }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumTimerScriptList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(TimerScriptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumTrapConfigAddIPPort: t.procedure
    .input(z.object({ agentNum: z.int32(), IP: z.string(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumTrapConfigDeleteIPPort: t.procedure
    .input(z.object({ agentNum: z.int32(), IP: z.string(), port: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumTrapConfigList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(TrapDestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumTrapList: t.procedure
    .input(z.object({ agentNum: z.int32() }))
    .output(z.array(z.string()).meta({ description: 'array of OID or Object strings' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumValueAddObjectInstance: t.procedure
    .input(z.object({ agentNum: z.int32(), object: z.string(), instance: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueEvalObjectInstance: t.procedure
    .input(z.object({ agentNum: z.int32(), object: z.string(), instance: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueGetObjectInstanceVariable: t.procedure
    .input(
      z.object({
        agentNum: z.int32(),
        object: z.string(),
        instance: z.string(),
        variable: z.string(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueInfoObject: t.procedure
    .input(z.object({ agentNum: z.int32(), object: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueInstancesObject: t.procedure
    .input(z.object({ agentNum: z.int32(), object: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueListOID: t.procedure
    .input(z.object({ agentNum: z.int32(), OID: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueMevalObjInsArray: t.procedure
    .input(z.object({ agentNum: z.int32(), objInsArray: z.array(z.array(z.string())) }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueMgetObjInsVarArray: t.procedure
    .input(z.object({ agentNum: z.int32(), objInsVarArray: z.array(z.array(z.string())) }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueMibObject: t.procedure
    .input(z.object({ agentNum: z.int32(), object: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueMset: t.procedure
    .input(z.object({ agentNum: z.int32(), body: z.array(z.array(z.string())) }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueMunset: t.procedure
    .input(z.object({ agentNum: z.int32(), body: z.array(z.array(z.string())) }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueNameOID: t.procedure
    .input(z.object({ agentNum: z.int32(), OID: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueOidObject: t.procedure
    .input(z.object({ agentNum: z.int32(), object: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumValueRemoveObjectInstance: t.procedure
    .input(z.object({ agentNum: z.int32(), object: z.string(), instance: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueSetObjectInstanceVariable: t.procedure
    .input(
      z.object({
        agentNum: z.int32(),
        object: z.string(),
        instance: z.string(),
        variable: z.string(),
        body: z.string(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueSplitOID: t.procedure
    .input(z.object({ agentNum: z.int32(), OID: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueStateGetObject: t.procedure
    .input(z.object({ agentNum: z.int32(), object: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueStateSetObjectState: t.procedure
    .input(z.object({ agentNum: z.int32(), object: z.string(), state: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueUnsetObjectInstanceVariable: t.procedure
    .input(
      z.object({
        agentNum: z.int32(),
        object: z.string(),
        instance: z.string(),
        variable: z.string(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueVariablesObjectInstance: t.procedure
    .input(z.object({ agentNum: z.int32(), object: z.string(), instance: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicClearFirstAgentNumLastAgentNum: t.procedure
    .input(z.object({ firstAgentNum: z.int32(), lastAgentNum: z.int32() }))
    .output(z.record(z.string(), z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetActiveDataList: t.procedure.output(z.array(z.int32())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetActiveList: t.procedure.output(z.array(z.int32())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetCfgfile: t.procedure.output(z.record(z.string(), z.int32())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetCfgfileChanged: t.procedure.output(z.record(z.string(), z.int32())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetChangedConfigList: t.procedure.output(z.array(z.int32())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetChangedStateList: t.procedure.output(z.array(AgentStateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetClients: t.procedure.output(z.record(z.string(), z.int32())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetConfiguredList: t.procedure.output(z.array(z.int32())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetInterfaces: t.procedure.output(z.record(z.string(), z.int32())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetLast: t.procedure.output(z.int32()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetLog: t.procedure.output(z.record(z.string(), z.int32())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetMax: t.procedure.output(z.int32()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetNetaddr: t.procedure.output(z.record(z.string(), z.int32())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetNetdev: t.procedure.output(z.record(z.string(), z.int32())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetProduct: t.procedure.output(z.record(z.string(), z.int32())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetProtocols: t.procedure.output(z.record(z.string(), z.int32())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetReturn: t.procedure.output(z.record(z.string(), z.int32())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetVersion: t.procedure.output(z.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMimicLoadCfgFileFirstAgentNumLastAgentNumStartAgentNum: t.procedure
    .input(
      z.object({
        cfgFile: z.string(),
        firstAgentNum: z.int32(),
        lastAgentNum: z.int32(),
        startAgentNum: z.int32(),
      }),
    )
    .output(z.record(z.string(), z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicMgetInfoArray: t.procedure
    .input(z.object({ infoArray: z.array(z.string()) }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgCoapGetStatsHdr: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgDhcpGetStatsHdr: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgIpmiGetStatsHdr: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgMqttGetStatsHdr: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgNetflowGetStatsHdr: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgProxyGetStatsHdr: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgSflowGetStatsHdr: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgSnmptcpGetStatsHdr: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgSshGetStatsHdr: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgSyslogGetStatsHdr: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgTelnetGetStatsHdr: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgTftpGetStatsHdr: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgTodGetStatsHdr: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgWebGetStatsHdr: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMimicSave: t.procedure.output(z.record(z.string(), z.int32())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMimicSaveasCfgFileFirstAgentNumLastAgentNum: t.procedure
    .input(z.object({ cfgFile: z.string(), firstAgentNum: z.int32(), lastAgentNum: z.int32() }))
    .output(z.record(z.string(), z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicSetLog: t.procedure
    .input(z.string())
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicSetNetdev: t.procedure.output(z.record(z.string(), z.int32())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMimicSetPersistent: t.procedure.output(z.record(z.string(), z.int32())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMimicStart: t.procedure.output(z.record(z.string(), z.int32())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMimicStop: t.procedure.output(z.record(z.string(), z.int32())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicStoreExistsVar: t.procedure
    .input(z.object({ var: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicStoreGetVar: t.procedure
    .input(z.object({ var: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicStoreList: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMimicStoreLreplaceVarIndex: t.procedure
    .input(z.object({ var: z.string(), index: z.int32(), body: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicStorePersistsVar: t.procedure
    .input(z.object({ var: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicStoreSetVarPersist: t.procedure
    .input(z.object({ var: z.string(), persist: z.int32(), body: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicStoreUnsetVar: t.procedure
    .input(z.object({ var: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicTerminate: t.procedure.output(z.record(z.string(), z.int32())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMimicTimerScriptAddScriptIntervalArg: t.procedure
    .input(z.object({ script: z.string(), interval: z.int32(), arg: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicTimerScriptDeleteScriptIntervalArg: t.procedure
    .input(z.object({ script: z.string(), interval: z.int32(), arg: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicTimerScriptList: t.procedure.output(z.array(TimerScriptSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
