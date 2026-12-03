import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AristaSwitchDataSourceRequestSchema,
  AristaSwitchDataSourceSchema,
  BrocadeSwitchDataSourceRequestSchema,
  BrocadeSwitchDataSourceSchema,
  CheckpointFirewallDataSourceRequestSchema,
  CheckpointFirewallDataSourceSchema,
  CiscoSwitchDataSourceRequestSchema,
  CiscoSwitchDataSourceSchema,
  DataSourceListResponseSchema,
  DellSwitchDataSourceRequestSchema,
  DellSwitchDataSourceSchema,
  HPOneViewManagerDataSourceRequestSchema,
  HPOneViewManagerDataSourceSchema,
  HPVCManagerDataSourceRequestSchema,
  HPVCManagerDataSourceSchema,
  JuniperSwitchDataSourceRequestSchema,
  JuniperSwitchDataSourceSchema,
  NSXControllerDataCollectionSchema,
  NSXVManagerDataSourceRequestSchema,
  NSXVManagerDataSourceSchema,
  PanFirewallDataSourceRequestSchema,
  PanFirewallDataSourceSchema,
  SNMP2cConfigSchema,
  SNMP3ConfigSchema,
  SNMPConfigSchema,
  UCSManagerDataSourceRequestSchema,
  UCSManagerDataSourceSchema,
  VCenterDataSourceRequestSchema,
  VCenterDataSourceSchema,
} from '../components'

const t = initTRPC.create()

export const dataSourcesRouter = t.router({
  getDataSourcesAristaSwitches: t.procedure
    .output(Schema.toStandardSchemaV1(DataSourceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesAristaSwitches: t.procedure
    .input(Schema.toStandardSchemaV1(AristaSwitchDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(AristaSwitchDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesAristaSwitchesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AristaSwitchDataSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesAristaSwitchesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: AristaSwitchDataSourceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AristaSwitchDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesAristaSwitchesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesAristaSwitchesIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesAristaSwitchesIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesAristaSwitchesIdSnmpConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SNMPConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesAristaSwitchesIdSnmpConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          config_snmp_2c: Schema.optionalKey(SNMP2cConfigSchema),
          config_snmp_3: Schema.optionalKey(SNMP3ConfigSchema),
          snmp_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          snmp_version: Schema.optionalKey(Schema.Literals(['v2c', 'v3'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SNMPConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesBrocadeSwitches: t.procedure
    .output(Schema.toStandardSchemaV1(DataSourceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesBrocadeSwitches: t.procedure
    .input(Schema.toStandardSchemaV1(BrocadeSwitchDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(BrocadeSwitchDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesBrocadeSwitchesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BrocadeSwitchDataSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesBrocadeSwitchesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: BrocadeSwitchDataSourceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrocadeSwitchDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesBrocadeSwitchesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesBrocadeSwitchesIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesBrocadeSwitchesIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesBrocadeSwitchesIdSnmpConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SNMPConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesBrocadeSwitchesIdSnmpConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          config_snmp_2c: Schema.optionalKey(SNMP2cConfigSchema),
          config_snmp_3: Schema.optionalKey(SNMP3ConfigSchema),
          snmp_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          snmp_version: Schema.optionalKey(Schema.Literals(['v2c', 'v3'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SNMPConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesCheckpointFirewalls: t.procedure
    .output(Schema.toStandardSchemaV1(DataSourceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesCheckpointFirewalls: t.procedure
    .input(Schema.toStandardSchemaV1(CheckpointFirewallDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(CheckpointFirewallDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesCheckpointFirewallsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CheckpointFirewallDataSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesCheckpointFirewallsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: CheckpointFirewallDataSourceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckpointFirewallDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesCheckpointFirewallsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesCheckpointFirewallsIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesCheckpointFirewallsIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesCiscoSwitches: t.procedure
    .output(Schema.toStandardSchemaV1(DataSourceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesCiscoSwitches: t.procedure
    .input(Schema.toStandardSchemaV1(CiscoSwitchDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(CiscoSwitchDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesCiscoSwitchesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CiscoSwitchDataSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesCiscoSwitchesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: CiscoSwitchDataSourceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CiscoSwitchDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesCiscoSwitchesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesCiscoSwitchesIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesCiscoSwitchesIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesCiscoSwitchesIdSnmpConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SNMPConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesCiscoSwitchesIdSnmpConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          config_snmp_2c: Schema.optionalKey(SNMP2cConfigSchema),
          config_snmp_3: Schema.optionalKey(SNMP3ConfigSchema),
          snmp_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          snmp_version: Schema.optionalKey(Schema.Literals(['v2c', 'v3'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SNMPConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesDellSwitches: t.procedure
    .output(Schema.toStandardSchemaV1(DataSourceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesDellSwitches: t.procedure
    .input(Schema.toStandardSchemaV1(DellSwitchDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(DellSwitchDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesDellSwitchesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DellSwitchDataSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesDellSwitchesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: DellSwitchDataSourceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DellSwitchDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesDellSwitchesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesDellSwitchesIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesDellSwitchesIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesDellSwitchesIdSnmpConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SNMPConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesDellSwitchesIdSnmpConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          config_snmp_2c: Schema.optionalKey(SNMP2cConfigSchema),
          config_snmp_3: Schema.optionalKey(SNMP3ConfigSchema),
          snmp_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          snmp_version: Schema.optionalKey(Schema.Literals(['v2c', 'v3'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SNMPConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesHpovManagers: t.procedure
    .output(Schema.toStandardSchemaV1(DataSourceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesHpovManagers: t.procedure
    .input(Schema.toStandardSchemaV1(HPOneViewManagerDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(HPOneViewManagerDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesHpovManagersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(HPOneViewManagerDataSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesHpovManagersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: HPOneViewManagerDataSourceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HPOneViewManagerDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesHpovManagersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesHpovManagersIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesHpovManagersIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesHpvcManagers: t.procedure
    .output(Schema.toStandardSchemaV1(DataSourceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesHpvcManagers: t.procedure
    .input(Schema.toStandardSchemaV1(HPVCManagerDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(HPVCManagerDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesHpvcManagersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(HPVCManagerDataSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesHpvcManagersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: HPVCManagerDataSourceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HPVCManagerDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesHpvcManagersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesHpvcManagersIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesHpvcManagersIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesJuniperSwitches: t.procedure
    .output(Schema.toStandardSchemaV1(DataSourceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesJuniperSwitches: t.procedure
    .input(Schema.toStandardSchemaV1(JuniperSwitchDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(JuniperSwitchDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesJuniperSwitchesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(JuniperSwitchDataSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesJuniperSwitchesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: JuniperSwitchDataSourceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JuniperSwitchDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesJuniperSwitchesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesJuniperSwitchesIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesJuniperSwitchesIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesJuniperSwitchesIdSnmpConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SNMPConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesJuniperSwitchesIdSnmpConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          config_snmp_2c: Schema.optionalKey(SNMP2cConfigSchema),
          config_snmp_3: Schema.optionalKey(SNMP3ConfigSchema),
          snmp_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          snmp_version: Schema.optionalKey(Schema.Literals(['v2c', 'v3'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SNMPConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesNsxvManagers: t.procedure
    .output(Schema.toStandardSchemaV1(DataSourceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesNsxvManagers: t.procedure
    .input(Schema.toStandardSchemaV1(NSXVManagerDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(NSXVManagerDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesNsxvManagersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(NSXVManagerDataSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesNsxvManagersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: NSXVManagerDataSourceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NSXVManagerDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesNsxvManagersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesNsxvManagersIdControllerCluster: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(NSXControllerDataCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesNsxvManagersIdControllerCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          controller_password: Schema.optionalKey(Schema.String),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NSXControllerDataCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesNsxvManagersIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesNsxvManagersIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesPanoramaFirewalls: t.procedure
    .output(Schema.toStandardSchemaV1(DataSourceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesPanoramaFirewalls: t.procedure
    .input(Schema.toStandardSchemaV1(PanFirewallDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(PanFirewallDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesPanoramaFirewallsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PanFirewallDataSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesPanoramaFirewallsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: PanFirewallDataSourceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PanFirewallDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesPanoramaFirewallsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesPanoramaFirewallsIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesPanoramaFirewallsIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesUcsManagers: t.procedure
    .output(Schema.toStandardSchemaV1(DataSourceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesUcsManagers: t.procedure
    .input(Schema.toStandardSchemaV1(UCSManagerDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(UCSManagerDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesUcsManagersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UCSManagerDataSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesUcsManagersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: UCSManagerDataSourceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UCSManagerDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesUcsManagersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesUcsManagersIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesUcsManagersIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesUcsManagersIdSnmpConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SNMPConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesUcsManagersIdSnmpConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          config_snmp_2c: Schema.optionalKey(SNMP2cConfigSchema),
          config_snmp_3: Schema.optionalKey(SNMP3ConfigSchema),
          snmp_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          snmp_version: Schema.optionalKey(Schema.Literals(['v2c', 'v3'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SNMPConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesVcenters: t.procedure
    .output(Schema.toStandardSchemaV1(DataSourceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesVcenters: t.procedure
    .input(Schema.toStandardSchemaV1(VCenterDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(VCenterDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesVcentersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(VCenterDataSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesVcentersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: VCenterDataSourceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VCenterDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesVcentersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesVcentersIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesVcentersIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
