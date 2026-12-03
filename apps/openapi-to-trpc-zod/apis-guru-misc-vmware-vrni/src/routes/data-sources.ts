import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getDataSourcesAristaSwitches: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesAristaSwitches: t.procedure
    .input(AristaSwitchDataSourceRequestSchema)
    .output(AristaSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesAristaSwitchesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AristaSwitchDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesAristaSwitchesId: t.procedure
    .input(z.object({ id: z.string(), body: AristaSwitchDataSourceSchema }))
    .output(AristaSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesAristaSwitchesId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesAristaSwitchesIdDisable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesAristaSwitchesIdEnable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesAristaSwitchesIdSnmpConfig: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SNMPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesAristaSwitchesIdSnmpConfig: t.procedure
    .input(
      z.object({
        id: z.string(),
        config_snmp_2c: SNMP2cConfigSchema.exactOptional(),
        config_snmp_3: SNMP3ConfigSchema.exactOptional(),
        snmp_enabled: z.boolean().default(false).exactOptional(),
        snmp_version: z.enum(['v2c', 'v3']).exactOptional(),
      }),
    )
    .output(SNMPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesBrocadeSwitches: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesBrocadeSwitches: t.procedure
    .input(BrocadeSwitchDataSourceRequestSchema)
    .output(BrocadeSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesBrocadeSwitchesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BrocadeSwitchDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesBrocadeSwitchesId: t.procedure
    .input(z.object({ id: z.string(), body: BrocadeSwitchDataSourceSchema }))
    .output(BrocadeSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesBrocadeSwitchesId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesBrocadeSwitchesIdDisable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesBrocadeSwitchesIdEnable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesBrocadeSwitchesIdSnmpConfig: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SNMPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesBrocadeSwitchesIdSnmpConfig: t.procedure
    .input(
      z.object({
        id: z.string(),
        config_snmp_2c: SNMP2cConfigSchema.exactOptional(),
        config_snmp_3: SNMP3ConfigSchema.exactOptional(),
        snmp_enabled: z.boolean().default(false).exactOptional(),
        snmp_version: z.enum(['v2c', 'v3']).exactOptional(),
      }),
    )
    .output(SNMPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesCheckpointFirewalls: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesCheckpointFirewalls: t.procedure
    .input(CheckpointFirewallDataSourceRequestSchema)
    .output(CheckpointFirewallDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesCheckpointFirewallsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CheckpointFirewallDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesCheckpointFirewallsId: t.procedure
    .input(z.object({ id: z.string(), body: CheckpointFirewallDataSourceSchema }))
    .output(CheckpointFirewallDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesCheckpointFirewallsId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesCheckpointFirewallsIdDisable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesCheckpointFirewallsIdEnable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesCiscoSwitches: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesCiscoSwitches: t.procedure
    .input(CiscoSwitchDataSourceRequestSchema)
    .output(CiscoSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesCiscoSwitchesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CiscoSwitchDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesCiscoSwitchesId: t.procedure
    .input(z.object({ id: z.string(), body: CiscoSwitchDataSourceSchema }))
    .output(CiscoSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesCiscoSwitchesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesCiscoSwitchesIdDisable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesCiscoSwitchesIdEnable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesCiscoSwitchesIdSnmpConfig: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SNMPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesCiscoSwitchesIdSnmpConfig: t.procedure
    .input(
      z.object({
        id: z.string(),
        config_snmp_2c: SNMP2cConfigSchema.exactOptional(),
        config_snmp_3: SNMP3ConfigSchema.exactOptional(),
        snmp_enabled: z.boolean().default(false).exactOptional(),
        snmp_version: z.enum(['v2c', 'v3']).exactOptional(),
      }),
    )
    .output(SNMPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesDellSwitches: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesDellSwitches: t.procedure
    .input(DellSwitchDataSourceRequestSchema)
    .output(DellSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesDellSwitchesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DellSwitchDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesDellSwitchesId: t.procedure
    .input(z.object({ id: z.string(), body: DellSwitchDataSourceSchema }))
    .output(DellSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesDellSwitchesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesDellSwitchesIdDisable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesDellSwitchesIdEnable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesDellSwitchesIdSnmpConfig: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SNMPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesDellSwitchesIdSnmpConfig: t.procedure
    .input(
      z.object({
        id: z.string(),
        config_snmp_2c: SNMP2cConfigSchema.exactOptional(),
        config_snmp_3: SNMP3ConfigSchema.exactOptional(),
        snmp_enabled: z.boolean().default(false).exactOptional(),
        snmp_version: z.enum(['v2c', 'v3']).exactOptional(),
      }),
    )
    .output(SNMPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesHpovManagers: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesHpovManagers: t.procedure
    .input(HPOneViewManagerDataSourceRequestSchema)
    .output(HPOneViewManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesHpovManagersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(HPOneViewManagerDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesHpovManagersId: t.procedure
    .input(z.object({ id: z.string(), body: HPOneViewManagerDataSourceSchema }))
    .output(HPOneViewManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesHpovManagersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesHpovManagersIdDisable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesHpovManagersIdEnable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesHpvcManagers: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesHpvcManagers: t.procedure
    .input(HPVCManagerDataSourceRequestSchema)
    .output(HPVCManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesHpvcManagersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(HPVCManagerDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesHpvcManagersId: t.procedure
    .input(z.object({ id: z.string(), body: HPVCManagerDataSourceSchema }))
    .output(HPVCManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesHpvcManagersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesHpvcManagersIdDisable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesHpvcManagersIdEnable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesJuniperSwitches: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesJuniperSwitches: t.procedure
    .input(JuniperSwitchDataSourceRequestSchema)
    .output(JuniperSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesJuniperSwitchesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(JuniperSwitchDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesJuniperSwitchesId: t.procedure
    .input(z.object({ id: z.string(), body: JuniperSwitchDataSourceSchema }))
    .output(JuniperSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesJuniperSwitchesId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesJuniperSwitchesIdDisable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesJuniperSwitchesIdEnable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesJuniperSwitchesIdSnmpConfig: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SNMPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesJuniperSwitchesIdSnmpConfig: t.procedure
    .input(
      z.object({
        id: z.string(),
        config_snmp_2c: SNMP2cConfigSchema.exactOptional(),
        config_snmp_3: SNMP3ConfigSchema.exactOptional(),
        snmp_enabled: z.boolean().default(false).exactOptional(),
        snmp_version: z.enum(['v2c', 'v3']).exactOptional(),
      }),
    )
    .output(SNMPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesNsxvManagers: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesNsxvManagers: t.procedure
    .input(NSXVManagerDataSourceRequestSchema)
    .output(NSXVManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesNsxvManagersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(NSXVManagerDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesNsxvManagersId: t.procedure
    .input(z.object({ id: z.string(), body: NSXVManagerDataSourceSchema }))
    .output(NSXVManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesNsxvManagersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataSourcesNsxvManagersIdControllerCluster: t.procedure
    .input(z.object({ id: z.string() }))
    .output(NSXControllerDataCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesNsxvManagersIdControllerCluster: t.procedure
    .input(
      z.object({
        id: z.string(),
        controller_password: z.string().exactOptional(),
        enabled: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(NSXControllerDataCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesNsxvManagersIdDisable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesNsxvManagersIdEnable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesPanoramaFirewalls: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesPanoramaFirewalls: t.procedure
    .input(PanFirewallDataSourceRequestSchema)
    .output(PanFirewallDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesPanoramaFirewallsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PanFirewallDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesPanoramaFirewallsId: t.procedure
    .input(z.object({ id: z.string(), body: PanFirewallDataSourceSchema }))
    .output(PanFirewallDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesPanoramaFirewallsId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesPanoramaFirewallsIdDisable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesPanoramaFirewallsIdEnable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesUcsManagers: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesUcsManagers: t.procedure
    .input(UCSManagerDataSourceRequestSchema)
    .output(UCSManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesUcsManagersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(UCSManagerDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesUcsManagersId: t.procedure
    .input(z.object({ id: z.string(), body: UCSManagerDataSourceSchema }))
    .output(UCSManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesUcsManagersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesUcsManagersIdDisable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesUcsManagersIdEnable: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesUcsManagersIdSnmpConfig: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SNMPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesUcsManagersIdSnmpConfig: t.procedure
    .input(
      z.object({
        id: z.string(),
        config_snmp_2c: SNMP2cConfigSchema.exactOptional(),
        config_snmp_3: SNMP3ConfigSchema.exactOptional(),
        snmp_enabled: z.boolean().default(false).exactOptional(),
        snmp_version: z.enum(['v2c', 'v3']).exactOptional(),
      }),
    )
    .output(SNMPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesVcenters: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesVcenters: t.procedure
    .input(VCenterDataSourceRequestSchema)
    .output(VCenterDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesVcentersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(VCenterDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesVcentersId: t.procedure
    .input(z.object({ id: z.string(), body: VCenterDataSourceSchema }))
    .output(VCenterDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesVcentersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesVcentersIdDisable: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesVcentersIdEnable: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
