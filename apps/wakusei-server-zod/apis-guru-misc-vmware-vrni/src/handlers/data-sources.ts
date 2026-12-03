import { os } from '@orpc/server'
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

export const getDataSourcesAristaSwitches = os
  .route({
    method: 'GET',
    path: '/data-sources/arista-switches',
    tags: ['Data Sources'],
    summary: 'List arista switch data sources',
    description: 'List arista switch data sources',
  })
  .output(DataSourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesAristaSwitches = os
  .route({
    method: 'POST',
    path: '/data-sources/arista-switches',
    tags: ['Data Sources'],
    summary: 'Create an arista switch data source',
    description: 'Add arista switch data source',
    successStatus: 201,
  })
  .input(AristaSwitchDataSourceRequestSchema)
  .output(AristaSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesAristaSwitchesId = os
  .route({
    method: 'GET',
    path: '/data-sources/arista-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Show arista switch data source details',
    description: 'Show arista switch data source details',
  })
  .input(z.object({ id: z.string() }))
  .output(AristaSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesAristaSwitchesId = os
  .route({
    method: 'PUT',
    path: '/data-sources/arista-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Update an arista switch data source',
    description: 'Update an switch data source',
  })
  .input(z.object({ id: z.string() }))
  .output(AristaSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataSourcesAristaSwitchesId = os
  .route({
    method: 'DELETE',
    path: '/data-sources/arista-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Delete an arista switch data source',
    description: 'Delete an arista switch data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesAristaSwitchesIdDisable = os
  .route({
    method: 'POST',
    path: '/data-sources/arista-switches/{id}/disable',
    tags: ['Data Sources'],
    summary: 'Disable an arista switch data source',
    description: 'Disable an arista switch data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesAristaSwitchesIdEnable = os
  .route({
    method: 'POST',
    path: '/data-sources/arista-switches/{id}/enable',
    tags: ['Data Sources'],
    summary: 'Enable an arista switch data source',
    description: 'Enable an arista switch data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesAristaSwitchesIdSnmpConfig = os
  .route({
    method: 'GET',
    path: '/data-sources/arista-switches/{id}/snmp-config',
    tags: ['Data Sources'],
    summary: 'Show snmp config for arista switch data source',
    description: 'Show snmp config for arista switch data source',
  })
  .input(z.object({ id: z.string() }))
  .output(SNMPConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesAristaSwitchesIdSnmpConfig = os
  .route({
    method: 'PUT',
    path: '/data-sources/arista-switches/{id}/snmp-config',
    tags: ['Data Sources'],
    summary: 'Update snmp config for arista switch data source',
    description: 'Update snmp config for arista switch data source',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesBrocadeSwitches = os
  .route({
    method: 'GET',
    path: '/data-sources/brocade-switches',
    tags: ['Data Sources'],
    summary: 'List brocade switch data sources',
    description: 'List brocade switch data sources',
  })
  .output(DataSourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesBrocadeSwitches = os
  .route({
    method: 'POST',
    path: '/data-sources/brocade-switches',
    tags: ['Data Sources'],
    summary: 'Create a brocade switch data source',
    description: 'Add brocade switch as a data source',
    successStatus: 201,
  })
  .input(BrocadeSwitchDataSourceRequestSchema)
  .output(BrocadeSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesBrocadeSwitchesId = os
  .route({
    method: 'GET',
    path: '/data-sources/brocade-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Show brocade switch data source details',
    description: 'Show brocade switch data source details',
  })
  .input(z.object({ id: z.string() }))
  .output(BrocadeSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesBrocadeSwitchesId = os
  .route({
    method: 'PUT',
    path: '/data-sources/brocade-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Update a brocade switch data source',
    description:
      'Update a brocade switch data source. Only credentials, nickname and notes can be updated.',
  })
  .input(z.object({ id: z.string() }))
  .output(BrocadeSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataSourcesBrocadeSwitchesId = os
  .route({
    method: 'DELETE',
    path: '/data-sources/brocade-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Delete a brocade switch data source',
    description: 'Delete a brocade switch data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesBrocadeSwitchesIdDisable = os
  .route({
    method: 'POST',
    path: '/data-sources/brocade-switches/{id}/disable',
    tags: ['Data Sources'],
    summary: 'Disable a brocade switch data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesBrocadeSwitchesIdEnable = os
  .route({
    method: 'POST',
    path: '/data-sources/brocade-switches/{id}/enable',
    tags: ['Data Sources'],
    summary: 'Enable a brocade switch data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesBrocadeSwitchesIdSnmpConfig = os
  .route({
    method: 'GET',
    path: '/data-sources/brocade-switches/{id}/snmp-config',
    tags: ['Data Sources'],
    summary: 'Show snmp config for brocade switch data source',
    description: 'Show snmp config for brocade switch data source',
  })
  .input(z.object({ id: z.string() }))
  .output(SNMPConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesBrocadeSwitchesIdSnmpConfig = os
  .route({
    method: 'PUT',
    path: '/data-sources/brocade-switches/{id}/snmp-config',
    tags: ['Data Sources'],
    summary: 'Update snmp config for brocade switch data source',
    description: 'Update snmp config for brocade switch data source',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesCheckpointFirewalls = os
  .route({
    method: 'GET',
    path: '/data-sources/checkpoint-firewalls',
    tags: ['Data Sources'],
    summary: 'List checkpoint firewall data sources',
    description: 'List checkpoint firewall data sources',
  })
  .output(DataSourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesCheckpointFirewalls = os
  .route({
    method: 'POST',
    path: '/data-sources/checkpoint-firewalls',
    tags: ['Data Sources'],
    summary: 'Create a checkpoint firewall',
    description: 'Add checkpoint firewall as data source',
    successStatus: 201,
  })
  .input(CheckpointFirewallDataSourceRequestSchema)
  .output(CheckpointFirewallDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesCheckpointFirewallsId = os
  .route({
    method: 'GET',
    path: '/data-sources/checkpoint-firewalls/{id}',
    tags: ['Data Sources'],
    summary: 'Show checkpoint firewall data source details',
    description: 'Show checkpoint firewall data source details',
  })
  .input(z.object({ id: z.string() }))
  .output(CheckpointFirewallDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesCheckpointFirewallsId = os
  .route({
    method: 'PUT',
    path: '/data-sources/checkpoint-firewalls/{id}',
    tags: ['Data Sources'],
    summary: 'Update a checkpoint firewall data source',
    description: 'Update a checkpoint firewall data source',
  })
  .input(z.object({ id: z.string() }))
  .output(CheckpointFirewallDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataSourcesCheckpointFirewallsId = os
  .route({
    method: 'DELETE',
    path: '/data-sources/checkpoint-firewalls/{id}',
    tags: ['Data Sources'],
    summary: 'Delete a checkpoint firewall data source',
    description: 'Delete a checkpoint firewall data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesCheckpointFirewallsIdDisable = os
  .route({
    method: 'POST',
    path: '/data-sources/checkpoint-firewalls/{id}/disable',
    tags: ['Data Sources'],
    summary: 'Disable a checkpoint firewall data source',
    description: 'Disable a checkpoint firewall data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesCheckpointFirewallsIdEnable = os
  .route({
    method: 'POST',
    path: '/data-sources/checkpoint-firewalls/{id}/enable',
    tags: ['Data Sources'],
    summary: 'Enable a checkpoint firewall data source',
    description: 'Enable a checkpoint firewall data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesCiscoSwitches = os
  .route({
    method: 'GET',
    path: '/data-sources/cisco-switches',
    tags: ['Data Sources'],
    summary: 'List cisco switch data sources',
    description: 'List cisco switch data sources',
  })
  .output(DataSourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesCiscoSwitches = os
  .route({
    method: 'POST',
    path: '/data-sources/cisco-switches',
    tags: ['Data Sources'],
    summary: 'Create a cisco switch data source',
    description:
      'Add cisco switch as data source. User must provide one of ip or fqdn field in the request body.\nAppropriate proxy id is retrieved from infra/nodes URL to select the proxy node.',
    successStatus: 201,
  })
  .input(CiscoSwitchDataSourceRequestSchema)
  .output(CiscoSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesCiscoSwitchesId = os
  .route({
    method: 'GET',
    path: '/data-sources/cisco-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Show cisco switch data source details',
    description: 'Show cisco switch data source details',
  })
  .input(z.object({ id: z.string() }))
  .output(CiscoSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesCiscoSwitchesId = os
  .route({
    method: 'PUT',
    path: '/data-sources/cisco-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Update a cisco switch data source',
    description:
      'Update a cisco switch data source. Only credentials, nickname and notes can be updated.',
  })
  .input(z.object({ id: z.string() }))
  .output(CiscoSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataSourcesCiscoSwitchesId = os
  .route({
    method: 'DELETE',
    path: '/data-sources/cisco-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Delete a cisco switch data source',
    description: 'Delete a cisco switch data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesCiscoSwitchesIdDisable = os
  .route({
    method: 'POST',
    path: '/data-sources/cisco-switches/{id}/disable',
    tags: ['Data Sources'],
    summary: 'Disable a cisco switch data source',
    description: 'Disable a cisco switch data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesCiscoSwitchesIdEnable = os
  .route({
    method: 'POST',
    path: '/data-sources/cisco-switches/{id}/enable',
    tags: ['Data Sources'],
    summary: 'Enable a cisco switch data source',
    description: 'Enable a cisco switch data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesCiscoSwitchesIdSnmpConfig = os
  .route({
    method: 'GET',
    path: '/data-sources/cisco-switches/{id}/snmp-config',
    tags: ['Data Sources'],
    summary: 'Show snmp config for cisco switch data source',
    description: 'Show snmp config for cisco switch data source',
  })
  .input(z.object({ id: z.string() }))
  .output(SNMPConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesCiscoSwitchesIdSnmpConfig = os
  .route({
    method: 'PUT',
    path: '/data-sources/cisco-switches/{id}/snmp-config',
    tags: ['Data Sources'],
    summary: 'Update snmp config for cisco switch data source',
    description: 'Update snmp config for cisco switch data source',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesDellSwitches = os
  .route({
    method: 'GET',
    path: '/data-sources/dell-switches',
    tags: ['Data Sources'],
    summary: 'List dell switch data sources',
    description: 'List dell switch data sources',
  })
  .output(DataSourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesDellSwitches = os
  .route({
    method: 'POST',
    path: '/data-sources/dell-switches',
    tags: ['Data Sources'],
    summary: 'Create a dell switch data source',
    description: 'Add a dell switch as data source',
    successStatus: 201,
  })
  .input(DellSwitchDataSourceRequestSchema)
  .output(DellSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesDellSwitchesId = os
  .route({
    method: 'GET',
    path: '/data-sources/dell-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Show dell switch data source details',
    description: 'Get a dell switch data source details',
  })
  .input(z.object({ id: z.string() }))
  .output(DellSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesDellSwitchesId = os
  .route({
    method: 'PUT',
    path: '/data-sources/dell-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Update a dell switch data source',
    description:
      'Update a dell switch data source. Only credentials, nickname and notes can be updated',
  })
  .input(z.object({ id: z.string() }))
  .output(DellSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataSourcesDellSwitchesId = os
  .route({
    method: 'DELETE',
    path: '/data-sources/dell-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Delete a dell switch data source',
    description: 'Delete a data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesDellSwitchesIdDisable = os
  .route({
    method: 'POST',
    path: '/data-sources/dell-switches/{id}/disable',
    tags: ['Data Sources'],
    summary: 'Disable a dell switch data source',
    description: 'Disable a dell switch data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesDellSwitchesIdEnable = os
  .route({
    method: 'POST',
    path: '/data-sources/dell-switches/{id}/enable',
    tags: ['Data Sources'],
    summary: 'Enable a dell switch data source',
    description: 'Enable a dell switch data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesDellSwitchesIdSnmpConfig = os
  .route({
    method: 'GET',
    path: '/data-sources/dell-switches/{id}/snmp-config',
    tags: ['Data Sources'],
    summary: 'Show snmp config for dell switch data source',
    description: 'Show snmp config for dell switch data source',
  })
  .input(z.object({ id: z.string() }))
  .output(SNMPConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesDellSwitchesIdSnmpConfig = os
  .route({
    method: 'PUT',
    path: '/data-sources/dell-switches/{id}/snmp-config',
    tags: ['Data Sources'],
    summary: 'Update snmp config for dell switch data source',
    description: 'Update snmp config for dell switch data source',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesHpovManagers = os
  .route({
    method: 'GET',
    path: '/data-sources/hpov-managers',
    tags: ['Data Sources'],
    summary: 'List hp oneview manager data sources',
    description: 'List hp oneview manager data sources',
  })
  .output(DataSourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesHpovManagers = os
  .route({
    method: 'POST',
    path: '/data-sources/hpov-managers',
    tags: ['Data Sources'],
    summary: 'Create a hp oneview manager data source',
    description: 'Add a hp oneview manager data source',
    successStatus: 201,
  })
  .input(HPOneViewManagerDataSourceRequestSchema)
  .output(HPOneViewManagerDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesHpovManagersId = os
  .route({
    method: 'GET',
    path: '/data-sources/hpov-managers/{id}',
    tags: ['Data Sources'],
    summary: 'Show hp oneview data source details',
    description: 'Show hp oneview data source details',
  })
  .input(z.object({ id: z.string() }))
  .output(HPOneViewManagerDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesHpovManagersId = os
  .route({
    method: 'PUT',
    path: '/data-sources/hpov-managers/{id}',
    tags: ['Data Sources'],
    summary: 'Update a hp oneview data source',
    description: 'Update a hp oneview data source',
  })
  .input(z.object({ id: z.string() }))
  .output(HPOneViewManagerDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataSourcesHpovManagersId = os
  .route({
    method: 'DELETE',
    path: '/data-sources/hpov-managers/{id}',
    tags: ['Data Sources'],
    summary: 'Delete a hp oneview data source',
    description: 'Delete a hp oneview data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesHpovManagersIdDisable = os
  .route({
    method: 'POST',
    path: '/data-sources/hpov-managers/{id}/disable',
    tags: ['Data Sources'],
    summary: 'Disable a hp oneview data source',
    description: 'Disable a hp oneview data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesHpovManagersIdEnable = os
  .route({
    method: 'POST',
    path: '/data-sources/hpov-managers/{id}/enable',
    tags: ['Data Sources'],
    summary: 'Enable a hp oneview data source',
    description: 'Enable a hp oneview data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesHpvcManagers = os
  .route({
    method: 'GET',
    path: '/data-sources/hpvc-managers',
    tags: ['Data Sources'],
    summary: 'List hpvc manager data sources',
    description: 'List hpvc manager data sources',
  })
  .output(DataSourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesHpvcManagers = os
  .route({
    method: 'POST',
    path: '/data-sources/hpvc-managers',
    tags: ['Data Sources'],
    summary: 'Create a hpvc manager data source',
    description: 'Add hpvc manager data source',
    successStatus: 201,
  })
  .input(HPVCManagerDataSourceRequestSchema)
  .output(HPVCManagerDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesHpvcManagersId = os
  .route({
    method: 'GET',
    path: '/data-sources/hpvc-managers/{id}',
    tags: ['Data Sources'],
    summary: 'Show hpvc data source details',
    description: 'Show hpvc data source details',
  })
  .input(z.object({ id: z.string() }))
  .output(HPVCManagerDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesHpvcManagersId = os
  .route({
    method: 'PUT',
    path: '/data-sources/hpvc-managers/{id}',
    tags: ['Data Sources'],
    summary: 'Update a hpvc manager data source',
    description: 'Update a hpvc manager data source',
  })
  .input(z.object({ id: z.string() }))
  .output(HPVCManagerDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataSourcesHpvcManagersId = os
  .route({
    method: 'DELETE',
    path: '/data-sources/hpvc-managers/{id}',
    tags: ['Data Sources'],
    summary: 'Delete a hpvc manager data source',
    description: 'Delete a hpvc manager data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesHpvcManagersIdDisable = os
  .route({
    method: 'POST',
    path: '/data-sources/hpvc-managers/{id}/disable',
    tags: ['Data Sources'],
    summary: 'Disable a hpvc manager data source',
    description: 'Disable a hpvc manager data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesHpvcManagersIdEnable = os
  .route({
    method: 'POST',
    path: '/data-sources/hpvc-managers/{id}/enable',
    tags: ['Data Sources'],
    summary: 'Enable a hpvc manager data source',
    description: 'Enable a hpvc manager data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesJuniperSwitches = os
  .route({
    method: 'GET',
    path: '/data-sources/juniper-switches',
    tags: ['Data Sources'],
    summary: 'List juniper switch data sources',
    description: 'List juniper switch data sources',
  })
  .output(DataSourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesJuniperSwitches = os
  .route({
    method: 'POST',
    path: '/data-sources/juniper-switches',
    tags: ['Data Sources'],
    summary: 'Add a juniper switch as data source',
    description: 'Add switch Datasource',
    successStatus: 201,
  })
  .input(JuniperSwitchDataSourceRequestSchema)
  .output(JuniperSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesJuniperSwitchesId = os
  .route({
    method: 'GET',
    path: '/data-sources/juniper-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Show juniper switch data source details',
    description: 'Show juniper switch data source details',
  })
  .input(z.object({ id: z.string() }))
  .output(JuniperSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesJuniperSwitchesId = os
  .route({
    method: 'PUT',
    path: '/data-sources/juniper-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Update a juniper switch data source',
    description: 'Update a juniper switch data source',
  })
  .input(z.object({ id: z.string() }))
  .output(JuniperSwitchDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataSourcesJuniperSwitchesId = os
  .route({
    method: 'DELETE',
    path: '/data-sources/juniper-switches/{id}',
    tags: ['Data Sources'],
    summary: 'Delete a juniper switch data source',
    description: 'Delete a juniper switch data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesJuniperSwitchesIdDisable = os
  .route({
    method: 'POST',
    path: '/data-sources/juniper-switches/{id}/disable',
    tags: ['Data Sources'],
    summary: 'Disable a juniper switch data source',
    description: 'Disable a juniper switch data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesJuniperSwitchesIdEnable = os
  .route({
    method: 'POST',
    path: '/data-sources/juniper-switches/{id}/enable',
    tags: ['Data Sources'],
    summary: 'Enable a juniper switch data source',
    description: 'Enable a juniper switch data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesJuniperSwitchesIdSnmpConfig = os
  .route({
    method: 'GET',
    path: '/data-sources/juniper-switches/{id}/snmp-config',
    tags: ['Data Sources'],
    summary: 'Show snmp config for juniper switch data source',
    description: 'Show snmp config for juniper switch data source',
  })
  .input(z.object({ id: z.string() }))
  .output(SNMPConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesJuniperSwitchesIdSnmpConfig = os
  .route({
    method: 'PUT',
    path: '/data-sources/juniper-switches/{id}/snmp-config',
    tags: ['Data Sources'],
    summary: 'Update snmp config for a juniper switch data source',
    description: 'Update snmp config for a juniper switch data source',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesNsxvManagers = os
  .route({
    method: 'GET',
    path: '/data-sources/nsxv-managers',
    tags: ['Data Sources'],
    summary: 'List nsx-v manager data sources',
    description: 'List nsx-v manager data sources',
  })
  .output(DataSourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesNsxvManagers = os
  .route({
    method: 'POST',
    path: '/data-sources/nsxv-managers',
    tags: ['Data Sources'],
    summary: 'Create a nsx-v manager data source',
    description: 'Add a nsx-v manager data source',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(NSXVManagerDataSourceRequestSchema)
  .output(NSXVManagerDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesNsxvManagersId = os
  .route({
    method: 'GET',
    path: '/data-sources/nsxv-managers/{id}',
    tags: ['Data Sources'],
    summary: 'Show nsx-v manager data source details',
    description: 'Show nsx-v manager data source details',
  })
  .input(z.object({ id: z.string() }))
  .output(NSXVManagerDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesNsxvManagersId = os
  .route({
    method: 'PUT',
    path: '/data-sources/nsxv-managers/{id}',
    tags: ['Data Sources'],
    summary: 'Update a nsx-v manager data source',
    description: 'Update a nsx-v manager data source',
  })
  .input(z.object({ id: z.string() }))
  .output(NSXVManagerDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataSourcesNsxvManagersId = os
  .route({
    method: 'DELETE',
    path: '/data-sources/nsxv-managers/{id}',
    tags: ['Data Sources'],
    summary: 'Delete a nsx-v manager data source',
    description: 'Delete a nsx-v manager data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesNsxvManagersIdControllerCluster = os
  .route({
    method: 'GET',
    path: '/data-sources/nsxv-managers/{id}/controller-cluster',
    tags: ['Data Sources'],
    summary: 'Show nsx controller-cluster details',
    description: 'Show nsx controller-cluster details',
  })
  .input(z.object({ id: z.string() }))
  .output(NSXControllerDataCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesNsxvManagersIdControllerCluster = os
  .route({
    method: 'PUT',
    path: '/data-sources/nsxv-managers/{id}/controller-cluster',
    tags: ['Data Sources'],
    summary: 'Update nsx controller-cluster details',
    description: 'Update nsx controller-cluster details',
  })
  .input(
    z.object({
      id: z.string(),
      controller_password: z.string().exactOptional(),
      enabled: z.boolean().default(false).exactOptional(),
    }),
  )
  .output(NSXControllerDataCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesNsxvManagersIdDisable = os
  .route({
    method: 'POST',
    path: '/data-sources/nsxv-managers/{id}/disable',
    tags: ['Data Sources'],
    summary: 'Disable a nsx-v manager data source',
    description: 'Disable a nsx-v manager data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesNsxvManagersIdEnable = os
  .route({
    method: 'POST',
    path: '/data-sources/nsxv-managers/{id}/enable',
    tags: ['Data Sources'],
    summary: 'Enable a nsx-v manager data source',
    description: 'Enable a nsx-v manager data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesPanoramaFirewalls = os
  .route({
    method: 'GET',
    path: '/data-sources/panorama-firewalls',
    tags: ['Data Sources'],
    summary: 'List panorama firewall data sources',
    description: 'List panorama firewall data sources',
  })
  .output(DataSourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesPanoramaFirewalls = os
  .route({
    method: 'POST',
    path: '/data-sources/panorama-firewalls',
    tags: ['Data Sources'],
    summary: 'Create panorama firewall data source',
    description: 'Add panorama firewall as data source',
    successStatus: 201,
  })
  .input(PanFirewallDataSourceRequestSchema)
  .output(PanFirewallDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesPanoramaFirewallsId = os
  .route({
    method: 'GET',
    path: '/data-sources/panorama-firewalls/{id}',
    tags: ['Data Sources'],
    summary: 'Show panorama firewall data source details',
    description: 'Show panorama firewall data source details',
  })
  .input(z.object({ id: z.string() }))
  .output(PanFirewallDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesPanoramaFirewallsId = os
  .route({
    method: 'PUT',
    path: '/data-sources/panorama-firewalls/{id}',
    tags: ['Data Sources'],
    summary: 'Update a panorama firewall data source',
    description: 'Update a panorama firewall data source',
  })
  .input(z.object({ id: z.string() }))
  .output(PanFirewallDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataSourcesPanoramaFirewallsId = os
  .route({
    method: 'DELETE',
    path: '/data-sources/panorama-firewalls/{id}',
    tags: ['Data Sources'],
    summary: 'Delete a panorama firewall data source',
    description: 'Delete a panorama firewall data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesPanoramaFirewallsIdDisable = os
  .route({
    method: 'POST',
    path: '/data-sources/panorama-firewalls/{id}/disable',
    tags: ['Data Sources'],
    summary: 'Disable a panorama firewall data source',
    description: 'Disable a panorama firewall data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesPanoramaFirewallsIdEnable = os
  .route({
    method: 'POST',
    path: '/data-sources/panorama-firewalls/{id}/enable',
    tags: ['Data Sources'],
    summary: 'Enable a panorama firewall data source',
    description: 'Enable a panorama firewall data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesUcsManagers = os
  .route({
    method: 'GET',
    path: '/data-sources/ucs-managers',
    tags: ['Data Sources'],
    summary: 'List ucs manager data sources',
    description: 'List ucs manager data sources',
  })
  .output(DataSourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesUcsManagers = os
  .route({
    method: 'POST',
    path: '/data-sources/ucs-managers',
    tags: ['Data Sources'],
    summary: 'Create an ucs manager data source',
    description: 'Add an ucs manager as data source',
    successStatus: 201,
  })
  .input(UCSManagerDataSourceRequestSchema)
  .output(UCSManagerDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesUcsManagersId = os
  .route({
    method: 'GET',
    path: '/data-sources/ucs-managers/{id}',
    tags: ['Data Sources'],
    summary: 'Show ucs manager data source details',
    description: 'Show ucs manager data source details',
  })
  .input(z.object({ id: z.string() }))
  .output(UCSManagerDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesUcsManagersId = os
  .route({
    method: 'PUT',
    path: '/data-sources/ucs-managers/{id}',
    tags: ['Data Sources'],
    summary: 'Update an ucs manager data source',
    description: 'Update an ucs manager data source',
  })
  .input(z.object({ id: z.string() }))
  .output(UCSManagerDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataSourcesUcsManagersId = os
  .route({
    method: 'DELETE',
    path: '/data-sources/ucs-managers/{id}',
    tags: ['Data Sources'],
    summary: 'Delete an ucs manager data source',
    description: 'Delete an ucs manager data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesUcsManagersIdDisable = os
  .route({
    method: 'POST',
    path: '/data-sources/ucs-managers/{id}/disable',
    tags: ['Data Sources'],
    summary: 'Disable an ucs manager data source',
    description: 'Disable an ucs manager data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesUcsManagersIdEnable = os
  .route({
    method: 'POST',
    path: '/data-sources/ucs-managers/{id}/enable',
    tags: ['Data Sources'],
    summary: 'Enable an ucs manager data source',
    description: 'Enable an ucs manager data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesUcsManagersIdSnmpConfig = os
  .route({
    method: 'GET',
    path: '/data-sources/ucs-managers/{id}/snmp-config',
    tags: ['Data Sources'],
    summary: 'Show snmp config for ucs fabric interconnects',
    description: 'Show snmp config for ucs fabric interconnects',
  })
  .input(z.object({ id: z.string() }))
  .output(SNMPConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesUcsManagersIdSnmpConfig = os
  .route({
    method: 'PUT',
    path: '/data-sources/ucs-managers/{id}/snmp-config',
    tags: ['Data Sources'],
    summary: 'Update snmp config for ucs fabric interconnects',
    description: 'Update snmp config for ucs fabric interconnects',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesVcenters = os
  .route({
    method: 'GET',
    path: '/data-sources/vcenters',
    tags: ['Data Sources'],
    summary: 'List vCenter data sources',
    description: 'List vCenter data sources',
  })
  .output(DataSourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesVcenters = os
  .route({
    method: 'POST',
    path: '/data-sources/vcenters',
    tags: ['Data Sources'],
    summary: 'Create a vCenter data source',
    description:
      'Add a vcenter data source. User must provide one of ip or fqdn field in the request body.\nAppropriate proxy id is retrieved from infra/nodes URL to select the proxy node.',
    successStatus: 201,
  })
  .input(VCenterDataSourceRequestSchema)
  .output(VCenterDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataSourcesVcentersId = os
  .route({
    method: 'GET',
    path: '/data-sources/vcenters/{id}',
    tags: ['Data Sources'],
    summary: 'Show vCenter data source details',
    description: 'Show vCenter data source details',
  })
  .input(z.object({ id: z.string() }))
  .output(VCenterDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataSourcesVcentersId = os
  .route({
    method: 'PUT',
    path: '/data-sources/vcenters/{id}',
    tags: ['Data Sources'],
    summary: 'Update a vCenter data source.',
    description:
      'Update a vcenter data source. Only nickname, notes and credentials can be updated.',
  })
  .input(z.object({ id: z.string() }))
  .output(VCenterDataSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataSourcesVcentersId = os
  .route({
    method: 'DELETE',
    path: '/data-sources/vcenters/{id}',
    tags: ['Data Sources'],
    summary: 'Delete a vCenter data source',
    description: 'Delete a data source',
    successStatus: 204,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesVcentersIdDisable = os
  .route({
    method: 'POST',
    path: '/data-sources/vcenters/{id}/disable',
    tags: ['Data Sources'],
    summary: 'Disable a vCenter data source',
    description: 'Disable a vCenter data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataSourcesVcentersIdEnable = os
  .route({
    method: 'POST',
    path: '/data-sources/vcenters/{id}/enable',
    tags: ['Data Sources'],
    summary: 'Enable a vCenter data source',
    description: 'Enable a vCenter data source',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
