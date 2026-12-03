import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, agents: Schema.String, mask: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAccessDelUser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAccessGetAcldb: t.procedure.output(Schema.toStandardSchemaV1(Schema.String)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicAccessGetAdmindir: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAccessGetAdminuser: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAccessGetEnabled: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAccessList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AccessEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAccessLoadFilename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAccessSaveFilename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAccessSetAcldbDatabaseName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ databaseName: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAccessSetEnabledEnabledOrNot: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ enabledOrNot: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumAddIP: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          IP: Schema.String,
          body: Schema.Array(TripletSchema).annotate({ description: 'Triplet array' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumFromAddIPPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumFromDeleteIPPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumFromList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IPSourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetChanged: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetConfigChanged: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetDelay: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetDrops: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetInformTimeout: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetInterface: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetMask: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetMibs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TripletSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetNumStarts: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetOiddir: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetOwner: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetPdusize: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetPrivdir: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetProtocol: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetScen: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetSim: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetState: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetStateChanged: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetWrite: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumHalt: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumIpaliasAddIPPortMaskInterface: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
          mask: Schema.String,
          interface: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumIpaliasDeleteIPPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumIpaliasList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IPAliasSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumIpaliasStartIPPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumIpaliasStatusIPPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumIpaliasStopIPPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgCoapGetArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgCoapGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigCOAPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgCoapGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgCoapGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigCOAPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgCoapSetConfigArgumentValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgCoapSetTraceEnableOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpGetArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigDHCPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigDHCPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpParams: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgDhcpSetConfigArgumentValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgDhcpSetTraceEnableOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigIPMISchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigIPMISchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetAttr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), attr: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgIpmiSetConfigArgumentValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgIpmiSetTraceEnableOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgIpmiSetAttrValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          attr: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientGetProtstate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientGetState: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientMessageCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientMessageGetMsgNumAttr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          msgNum: Schema.Number.check(Schema.isInt32()),
          attr: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientMessageSetMsgNumAttrValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          msgNum: Schema.Number.check(Schema.isInt32()),
          attr: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientResubscribeSubNum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          subNum: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientRuntimeAbort: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientRuntimeConnect: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientRuntimeDisconnect: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetBrokerBrokerAddr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          brokerAddr: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetCleansessionCleanOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          cleanOrNot: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetClientidClientID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), clientID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetKeepaliveAliveTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          aliveTime: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetOnDisconnectAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), action: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetPasswordPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), password: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetPortPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), port: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetUsernameUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), username: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetWillmsgMsg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), msg: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetWillqosQos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), qos: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetWillretainRetain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), retain: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetWilltopicTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), topic: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientSubscribeCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientSubscribeGetSubNumAttr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          subNum: Schema.Number.check(Schema.isInt32()),
          attr: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSubscribeSetSubNumAttrValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          subNum: Schema.Number.check(Schema.isInt32()),
          attr: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientUnsubscribeSubNum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          subNum: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttGetArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigMQTTSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigMQTTSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttSetConfigArgumentValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttSetTraceEnableOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowFlowChangeDfsIntervalInterval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          interval: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowFlowChangeTfsIntervalInterval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          interval: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowFlowChangeFlowsetUidFieldNumAttrValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          'flowset-uid': Schema.Number.check(Schema.isInt32()),
          'field-num': Schema.Number.check(Schema.isInt32()),
          attr: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowFlowList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowGetArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigNETFLOWSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigNETFLOWSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowHalt: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowReload: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowSetCollectorCollectorIP: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          collectorIP: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowSetConfigArgumentValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowSetFilenameFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), fileName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowSetTraceEnableOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyGetArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigPROXYSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigPROXYSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgProxyPortAddPortTargetTargetPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          port: Schema.Number.check(Schema.isInt32()),
          target: Schema.String,
          targetPort: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyPortIsStartedPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyPortList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgProxyPortRemovePort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgProxyPortStartPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgProxyPortStopPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgProxySetConfigArgumentValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgProxySetTraceEnableOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSflowGetArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSflowGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigSFLOWSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSflowGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSflowGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigSFLOWSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowHalt: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowReload: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowSetConfigArgumentValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowSetTraceEnableOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpGetArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigSNMPTCPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigSNMPTCPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasDisableIpaddressPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasEnableIpaddressPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasIsenabledIpaddressPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IPAliasSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmptcpSetConfigArgumentValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmptcpSetTraceEnableOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSnmpv3AccessAddGroupNamePrefixSecurityModelSecurityLevelContextMatchReadViewWriteViewNotifyView:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            agentNum: Schema.Number.check(Schema.isInt32()),
            groupName: Schema.String,
            prefix: Schema.String,
            securityModel: Schema.String,
            securityLevel: Schema.String,
            contextMatch: Schema.String,
            readView: Schema.String,
            writeView: Schema.String,
            notifyView: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.String))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessDelAccessName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          accessName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3AccessList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigSNMPv3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetContextEngineid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineboots: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginetime: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSnmpv3GroupAddGroupNameSecurityModelSecurityName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          groupName: Schema.String,
          securityModel: Schema.String,
          securityName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupDelGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          groupName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GroupList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3SetConfigParameterValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          parameter: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSnmpv3UserAddUserNameSecurityNameAuthProtocolAuthKeyPrivProtocolPrivKey:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            agentNum: Schema.Number.check(Schema.isInt32()),
            userName: Schema.String,
            securityName: Schema.String,
            authProtocol: Schema.String,
            authKey: Schema.String,
            privProtocol: Schema.String,
            privKey: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.String))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3UserClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3UserDelUserName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), userName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3UserList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3UsmSave: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveasFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), filename: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3VacmSave: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveasFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), filename: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSnmpv3ViewAddViewNameViewTypeSubtreeMask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          viewName: Schema.String,
          viewType: Schema.String,
          subtree: Schema.String,
          mask: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewDelViewName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), viewName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3ViewList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshGetArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigSSHSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigSSHSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSshIpaliasDisableIpaddressPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSshIpaliasEnableIpaddressPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshIpaliasIsenabledIpaddressPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshIpaliasList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IPAliasSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSshSetConfigArgumentValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSshSetTraceEnableOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigSYSLOGSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigSYSLOGSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetAttr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), attr: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSyslogSendPri: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          pri: Schema.Number.check(Schema.isInt32()),
          hostname: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(Schema.String),
          separator: Schema.optionalKey(Schema.String),
          sequence: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSyslogSetConfigArgumentValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSyslogSetTraceEnableOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSyslogSetAttrValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          attr: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetConnectionLogonConnectionIDUserPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          connectionID: Schema.Number.check(Schema.isInt32()),
          user: Schema.String,
          password: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetConnectionRequestConnectionIDCommand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          connectionID: Schema.Number.check(Schema.isInt32()),
          command: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetConnectionSignalConnectionIDSignalName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          connectionID: Schema.Number.check(Schema.isInt32()),
          signalName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetGetArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigTELNETSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigTELNETSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetIpaliasDisableIpaddressPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetIpaliasEnableIpaddressPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetIpaliasIsenabledIpaddressPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetIpaliasList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IPAliasSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetKeymap: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetRulesdb: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetState: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetUserdb: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TelnetUserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetSetConfigArgumentValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetSetTraceEnableOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpGetArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigTFTPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigTFTPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgTftpSessionReadServerSrcfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), srcfile: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgTftpSessionWriteServerSrcfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), srcfile: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSetConfigArgumentValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSetTraceEnableOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpSessionIDGetParameter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          sessionID: Schema.String,
          parameter: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSessionIDSetParameterValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          sessionID: Schema.String,
          parameter: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSessionIDStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          sessionID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpSessionIDStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          sessionID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSessionIDStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          sessionID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGetArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigTODSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigTODSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGettimeServerServerAddrPortPortNumScriptScriptNameTimeoutTimeSecRetriesNumRetries:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            agentNum: Schema.Number.check(Schema.isInt32()),
            serverAddr: Schema.String,
            portNum: Schema.Number.check(Schema.isInt32()),
            scriptName: Schema.String,
            timeSec: Schema.Number.check(Schema.isInt32()),
            numRetries: Schema.Number.check(Schema.isInt32()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putMimicAgentAgentNumProtocolMsgTodSetConfigArgumentValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTodSetTraceEnableOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebGetArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigWEBSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebGetStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebGetTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ConfigWEBSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgWebPortAddPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebPortExistsPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgWebPortRemovePort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebPortSetPortProtocolVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          port: Schema.Number.check(Schema.isInt32()),
          protocol: Schema.String,
          version: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebPortStartPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebPortStopPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebSetConfigArgumentValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebSetTraceEnableOrNot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolProtGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), prot: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumReload: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSave: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetDelayDelay: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          delay: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetDropsDrops: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          drops: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetHostHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt()), host: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetInformTimeoutInformTimeout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          inform_timeout: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetInterfaceInterface: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt()), interface: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetMaskMask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt()), mask: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetMibs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          body: Schema.Array(TripletSchema).annotate({ description: 'Triplet array' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetOiddirOiddir: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), oiddir: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetOwnerOwner: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), owner: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetPdusizePdusize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          pdusize: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetPortPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetPrivdirPrivdir: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), privdir: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetProtocol: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          body: Schema.Array(Schema.String.annotate({ description: 'Protocol string' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetReadRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), read: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetStartStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          start: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetTraceTrace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          trace: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetValidateValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          validate: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetWriteWrite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), write: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStoreCopyOtherAgent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          otherAgent: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumStoreExistsVar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), var: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumStoreGetVar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), var: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumStoreList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStoreLreplaceVarIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          var: Schema.String,
          index: Schema.Number.check(Schema.isInt32()),
          body: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumStorePersistsVar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), var: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStoreSetVarPersist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          var: Schema.String,
          persist: Schema.Number.check(Schema.isInt32()),
          body: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStoreUnsetVar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), var: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumTimerScriptAddScriptIntervalArg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          script: Schema.String,
          interval: Schema.Number.check(Schema.isInt32()),
          arg: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumTimerScriptDeleteScriptIntervalArg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          script: Schema.String,
          interval: Schema.Number.check(Schema.isInt32()),
          arg: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumTimerScriptList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TimerScriptSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumTrapConfigAddIPPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumTrapConfigDeleteIPPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumTrapConfigList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TrapDestSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumTrapList: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ description: 'array of OID or Object strings' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumValueAddObjectInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          object: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueEvalObjectInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          object: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueGetObjectInstanceVariable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          object: Schema.String,
          instance: Schema.String,
          variable: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueInfoObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), object: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueInstancesObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), object: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueListOID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), OID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueMevalObjInsArray: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          objInsArray: Schema.Array(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueMgetObjInsVarArray: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          objInsVarArray: Schema.Array(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueMibObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), object: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueMset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          body: Schema.Array(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueMunset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          body: Schema.Array(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueNameOID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), OID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueOidObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), object: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumValueRemoveObjectInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          object: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueSetObjectInstanceVariable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          object: Schema.String,
          instance: Schema.String,
          variable: Schema.String,
          body: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueSplitOID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), OID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueStateGetObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agentNum: Schema.Number.check(Schema.isInt32()), object: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueStateSetObjectState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          object: Schema.String,
          state: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueUnsetObjectInstanceVariable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          object: Schema.String,
          instance: Schema.String,
          variable: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueVariablesObjectInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.Number.check(Schema.isInt32()),
          object: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicClearFirstAgentNumLastAgentNum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstAgentNum: Schema.Number.check(Schema.isInt32()),
          lastAgentNum: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetActiveDataList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetActiveList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetCfgfile: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetCfgfileChanged: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetChangedConfigList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetChangedStateList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AgentStateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetClients: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetConfiguredList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetInterfaces: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetLast: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetLog: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetMax: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetNetaddr: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetNetdev: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetProduct: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetProtocols: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetReturn: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetVersion: t.procedure.output(Schema.toStandardSchemaV1(Schema.String)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMimicLoadCfgFileFirstAgentNumLastAgentNumStartAgentNum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cfgFile: Schema.String,
          firstAgentNum: Schema.Number.check(Schema.isInt32()),
          lastAgentNum: Schema.Number.check(Schema.isInt32()),
          startAgentNum: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicMgetInfoArray: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ infoArray: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgCoapGetStatsHdr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgDhcpGetStatsHdr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgIpmiGetStatsHdr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgMqttGetStatsHdr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgNetflowGetStatsHdr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgProxyGetStatsHdr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgSflowGetStatsHdr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgSnmptcpGetStatsHdr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgSshGetStatsHdr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgSyslogGetStatsHdr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgTelnetGetStatsHdr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgTftpGetStatsHdr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgTodGetStatsHdr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgWebGetStatsHdr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicSave: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicSaveasCfgFileFirstAgentNumLastAgentNum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cfgFile: Schema.String,
          firstAgentNum: Schema.Number.check(Schema.isInt32()),
          lastAgentNum: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicSetLog: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.String))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicSetNetdev: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicSetPersistent: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicStart: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicStop: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicStoreExistsVar: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ var: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicStoreGetVar: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ var: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicStoreList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicStoreLreplaceVarIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          var: Schema.String,
          index: Schema.Number.check(Schema.isInt32()),
          body: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicStorePersistsVar: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ var: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicStoreSetVarPersist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          var: Schema.String,
          persist: Schema.Number.check(Schema.isInt32()),
          body: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicStoreUnsetVar: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ var: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicTerminate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicTimerScriptAddScriptIntervalArg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script: Schema.String,
          interval: Schema.Number.check(Schema.isInt32()),
          arg: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicTimerScriptDeleteScriptIntervalArg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script: Schema.String,
          interval: Schema.Number.check(Schema.isInt32()),
          arg: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicTimerScriptList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TimerScriptSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
