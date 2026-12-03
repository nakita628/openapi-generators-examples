import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ApplicationRequestSchema,
  ApplicationSchema,
  AristaSwitchDataSourceRequestSchema,
  AristaSwitchDataSourceSchema,
  BaseFirewallRuleSchema,
  BaseIPSetSchema,
  BaseL2NetworkSchema,
  BaseNSXManagerSchema,
  BaseSecurityGroupSchema,
  BaseServiceGroupSchema,
  BaseServiceSchema,
  BaseVirtualMachineSchema,
  BaseVnicSchema,
  BrocadeSwitchDataSourceRequestSchema,
  BrocadeSwitchDataSourceSchema,
  CheckpointFirewallDataSourceRequestSchema,
  CheckpointFirewallDataSourceSchema,
  CiscoSwitchDataSourceRequestSchema,
  CiscoSwitchDataSourceSchema,
  ClusterSchema,
  DataSourceListResponseSchema,
  DatastoreSchema,
  DellSwitchDataSourceRequestSchema,
  DellSwitchDataSourceSchema,
  DistributedVirtualPortgroupSchema,
  DistributedVirtualSwitchSchema,
  EntityNameSchema,
  FlowSchema,
  FolderSchema,
  GroupMembershipCriteriaSchema,
  HPOneViewManagerDataSourceRequestSchema,
  HPOneViewManagerDataSourceSchema,
  HPVCManagerDataSourceRequestSchema,
  HPVCManagerDataSourceSchema,
  HostSchema,
  JuniperSwitchDataSourceRequestSchema,
  JuniperSwitchDataSourceSchema,
  NSXControllerDataCollectionSchema,
  NSXVManagerDataSourceRequestSchema,
  NSXVManagerDataSourceSchema,
  NamesRequestSchema,
  NamesResponseSchema,
  NodeListResultSchema,
  NodeSchema,
  PagedListResponseSchema,
  PagedListResponseWithTimeSchema,
  PanFirewallDataSourceRequestSchema,
  PanFirewallDataSourceSchema,
  ProblemEventSchema,
  RecommendedRulesRequestSchema,
  RecommendedRulesSchema,
  SNMP2cConfigSchema,
  SNMP3ConfigSchema,
  SNMPConfigSchema,
  SearchRequestSchema,
  SecurityTagSchema,
  TierListResponseSchema,
  TierSchema,
  TokenSchema,
  UCSManagerDataSourceRequestSchema,
  UCSManagerDataSourceSchema,
  UserCredentialSchema,
  VCDatacenterSchema,
  VCenterDataSourceRequestSchema,
  VCenterDataSourceSchema,
  VCenterManagerSchema,
  VersionResponseSchema,
  VmknicSchema,
} from './components'

export const contract = {
  postAuthToken: oc
    .route({
      method: 'POST',
      path: '/auth/token',
      tags: ['Authentication'],
      summary: 'Create an auth token',
      description:
        '<html><body> vRealize Network Insight supports token based authentication.Tokens are non-modifiable identifiers returned by the system when the user has successfully authenticated using valid credentials. Token expires after expiry time returned in the response. All API requests must provide the auth token in Authorization header in following format.<br> Authorization &#58; NetworkInsight {token} <br> If a token is invalid or expired, 401-Unauthorized error gets returned in the response of the API request. </body></html>',
      successDescription: 'Success',
    })
    .input(UserCredentialSchema)
    .output(TokenSchema),
  deleteAuthToken: oc.route({
    method: 'DELETE',
    path: '/auth/token',
    tags: ['Authentication'],
    summary: 'Delete an auth token.',
    description:
      'Deletes the auth token provided in Authorization header.\nDeleting an expired or invalid token will result in 401 Unauthorized error.',
    successStatus: 204,
    successDescription: 'Success',
  }),
  getDataSourcesAristaSwitches: oc
    .route({
      method: 'GET',
      path: '/data-sources/arista-switches',
      tags: ['Data Sources'],
      summary: 'List arista switch data sources',
      description: 'List arista switch data sources',
    })
    .output(DataSourceListResponseSchema),
  postDataSourcesAristaSwitches: oc
    .route({
      method: 'POST',
      path: '/data-sources/arista-switches',
      tags: ['Data Sources'],
      summary: 'Create an arista switch data source',
      description: 'Add arista switch data source',
      successStatus: 201,
    })
    .input(AristaSwitchDataSourceRequestSchema)
    .output(AristaSwitchDataSourceSchema),
  getDataSourcesAristaSwitchesId: oc
    .route({
      method: 'GET',
      path: '/data-sources/arista-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Show arista switch data source details',
      description: 'Show arista switch data source details',
    })
    .input(v.object({ id: v.string() }))
    .output(AristaSwitchDataSourceSchema),
  putDataSourcesAristaSwitchesId: oc
    .route({
      method: 'PUT',
      path: '/data-sources/arista-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Update an arista switch data source',
      description: 'Update an switch data source',
    })
    .input(v.object({ id: v.string() }))
    .output(AristaSwitchDataSourceSchema),
  deleteDataSourcesAristaSwitchesId: oc
    .route({
      method: 'DELETE',
      path: '/data-sources/arista-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Delete an arista switch data source',
      description: 'Delete an arista switch data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesAristaSwitchesIdDisable: oc
    .route({
      method: 'POST',
      path: '/data-sources/arista-switches/{id}/disable',
      tags: ['Data Sources'],
      summary: 'Disable an arista switch data source',
      description: 'Disable an arista switch data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesAristaSwitchesIdEnable: oc
    .route({
      method: 'POST',
      path: '/data-sources/arista-switches/{id}/enable',
      tags: ['Data Sources'],
      summary: 'Enable an arista switch data source',
      description: 'Enable an arista switch data source',
    })
    .input(v.object({ id: v.string() })),
  getDataSourcesAristaSwitchesIdSnmpConfig: oc
    .route({
      method: 'GET',
      path: '/data-sources/arista-switches/{id}/snmp-config',
      tags: ['Data Sources'],
      summary: 'Show snmp config for arista switch data source',
      description: 'Show snmp config for arista switch data source',
    })
    .input(v.object({ id: v.string() }))
    .output(SNMPConfigSchema),
  putDataSourcesAristaSwitchesIdSnmpConfig: oc
    .route({
      method: 'PUT',
      path: '/data-sources/arista-switches/{id}/snmp-config',
      tags: ['Data Sources'],
      summary: 'Update snmp config for arista switch data source',
      description: 'Update snmp config for arista switch data source',
    })
    .input(
      v.object({
        id: v.string(),
        config_snmp_2c: v.optional(SNMP2cConfigSchema),
        config_snmp_3: v.optional(SNMP3ConfigSchema),
        snmp_enabled: v.optional(v.optional(v.boolean(), false)),
        snmp_version: v.optional(v.picklist(['v2c', 'v3'])),
      }),
    )
    .output(SNMPConfigSchema),
  getDataSourcesBrocadeSwitches: oc
    .route({
      method: 'GET',
      path: '/data-sources/brocade-switches',
      tags: ['Data Sources'],
      summary: 'List brocade switch data sources',
      description: 'List brocade switch data sources',
    })
    .output(DataSourceListResponseSchema),
  postDataSourcesBrocadeSwitches: oc
    .route({
      method: 'POST',
      path: '/data-sources/brocade-switches',
      tags: ['Data Sources'],
      summary: 'Create a brocade switch data source',
      description: 'Add brocade switch as a data source',
      successStatus: 201,
    })
    .input(BrocadeSwitchDataSourceRequestSchema)
    .output(BrocadeSwitchDataSourceSchema),
  getDataSourcesBrocadeSwitchesId: oc
    .route({
      method: 'GET',
      path: '/data-sources/brocade-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Show brocade switch data source details',
      description: 'Show brocade switch data source details',
    })
    .input(v.object({ id: v.string() }))
    .output(BrocadeSwitchDataSourceSchema),
  putDataSourcesBrocadeSwitchesId: oc
    .route({
      method: 'PUT',
      path: '/data-sources/brocade-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Update a brocade switch data source',
      description:
        'Update a brocade switch data source. Only credentials, nickname and notes can be updated.',
    })
    .input(v.object({ id: v.string() }))
    .output(BrocadeSwitchDataSourceSchema),
  deleteDataSourcesBrocadeSwitchesId: oc
    .route({
      method: 'DELETE',
      path: '/data-sources/brocade-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Delete a brocade switch data source',
      description: 'Delete a brocade switch data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesBrocadeSwitchesIdDisable: oc
    .route({
      method: 'POST',
      path: '/data-sources/brocade-switches/{id}/disable',
      tags: ['Data Sources'],
      summary: 'Disable a brocade switch data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesBrocadeSwitchesIdEnable: oc
    .route({
      method: 'POST',
      path: '/data-sources/brocade-switches/{id}/enable',
      tags: ['Data Sources'],
      summary: 'Enable a brocade switch data source',
    })
    .input(v.object({ id: v.string() })),
  getDataSourcesBrocadeSwitchesIdSnmpConfig: oc
    .route({
      method: 'GET',
      path: '/data-sources/brocade-switches/{id}/snmp-config',
      tags: ['Data Sources'],
      summary: 'Show snmp config for brocade switch data source',
      description: 'Show snmp config for brocade switch data source',
    })
    .input(v.object({ id: v.string() }))
    .output(SNMPConfigSchema),
  putDataSourcesBrocadeSwitchesIdSnmpConfig: oc
    .route({
      method: 'PUT',
      path: '/data-sources/brocade-switches/{id}/snmp-config',
      tags: ['Data Sources'],
      summary: 'Update snmp config for brocade switch data source',
      description: 'Update snmp config for brocade switch data source',
    })
    .input(
      v.object({
        id: v.string(),
        config_snmp_2c: v.optional(SNMP2cConfigSchema),
        config_snmp_3: v.optional(SNMP3ConfigSchema),
        snmp_enabled: v.optional(v.optional(v.boolean(), false)),
        snmp_version: v.optional(v.picklist(['v2c', 'v3'])),
      }),
    )
    .output(SNMPConfigSchema),
  getDataSourcesCheckpointFirewalls: oc
    .route({
      method: 'GET',
      path: '/data-sources/checkpoint-firewalls',
      tags: ['Data Sources'],
      summary: 'List checkpoint firewall data sources',
      description: 'List checkpoint firewall data sources',
    })
    .output(DataSourceListResponseSchema),
  postDataSourcesCheckpointFirewalls: oc
    .route({
      method: 'POST',
      path: '/data-sources/checkpoint-firewalls',
      tags: ['Data Sources'],
      summary: 'Create a checkpoint firewall',
      description: 'Add checkpoint firewall as data source',
      successStatus: 201,
    })
    .input(CheckpointFirewallDataSourceRequestSchema)
    .output(CheckpointFirewallDataSourceSchema),
  getDataSourcesCheckpointFirewallsId: oc
    .route({
      method: 'GET',
      path: '/data-sources/checkpoint-firewalls/{id}',
      tags: ['Data Sources'],
      summary: 'Show checkpoint firewall data source details',
      description: 'Show checkpoint firewall data source details',
    })
    .input(v.object({ id: v.string() }))
    .output(CheckpointFirewallDataSourceSchema),
  putDataSourcesCheckpointFirewallsId: oc
    .route({
      method: 'PUT',
      path: '/data-sources/checkpoint-firewalls/{id}',
      tags: ['Data Sources'],
      summary: 'Update a checkpoint firewall data source',
      description: 'Update a checkpoint firewall data source',
    })
    .input(v.object({ id: v.string() }))
    .output(CheckpointFirewallDataSourceSchema),
  deleteDataSourcesCheckpointFirewallsId: oc
    .route({
      method: 'DELETE',
      path: '/data-sources/checkpoint-firewalls/{id}',
      tags: ['Data Sources'],
      summary: 'Delete a checkpoint firewall data source',
      description: 'Delete a checkpoint firewall data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesCheckpointFirewallsIdDisable: oc
    .route({
      method: 'POST',
      path: '/data-sources/checkpoint-firewalls/{id}/disable',
      tags: ['Data Sources'],
      summary: 'Disable a checkpoint firewall data source',
      description: 'Disable a checkpoint firewall data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesCheckpointFirewallsIdEnable: oc
    .route({
      method: 'POST',
      path: '/data-sources/checkpoint-firewalls/{id}/enable',
      tags: ['Data Sources'],
      summary: 'Enable a checkpoint firewall data source',
      description: 'Enable a checkpoint firewall data source',
    })
    .input(v.object({ id: v.string() })),
  getDataSourcesCiscoSwitches: oc
    .route({
      method: 'GET',
      path: '/data-sources/cisco-switches',
      tags: ['Data Sources'],
      summary: 'List cisco switch data sources',
      description: 'List cisco switch data sources',
    })
    .output(DataSourceListResponseSchema),
  postDataSourcesCiscoSwitches: oc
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
    .output(CiscoSwitchDataSourceSchema),
  getDataSourcesCiscoSwitchesId: oc
    .route({
      method: 'GET',
      path: '/data-sources/cisco-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Show cisco switch data source details',
      description: 'Show cisco switch data source details',
    })
    .input(v.object({ id: v.string() }))
    .output(CiscoSwitchDataSourceSchema),
  putDataSourcesCiscoSwitchesId: oc
    .route({
      method: 'PUT',
      path: '/data-sources/cisco-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Update a cisco switch data source',
      description:
        'Update a cisco switch data source. Only credentials, nickname and notes can be updated.',
    })
    .input(v.object({ id: v.string() }))
    .output(CiscoSwitchDataSourceSchema),
  deleteDataSourcesCiscoSwitchesId: oc
    .route({
      method: 'DELETE',
      path: '/data-sources/cisco-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Delete a cisco switch data source',
      description: 'Delete a cisco switch data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesCiscoSwitchesIdDisable: oc
    .route({
      method: 'POST',
      path: '/data-sources/cisco-switches/{id}/disable',
      tags: ['Data Sources'],
      summary: 'Disable a cisco switch data source',
      description: 'Disable a cisco switch data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesCiscoSwitchesIdEnable: oc
    .route({
      method: 'POST',
      path: '/data-sources/cisco-switches/{id}/enable',
      tags: ['Data Sources'],
      summary: 'Enable a cisco switch data source',
      description: 'Enable a cisco switch data source',
    })
    .input(v.object({ id: v.string() })),
  getDataSourcesCiscoSwitchesIdSnmpConfig: oc
    .route({
      method: 'GET',
      path: '/data-sources/cisco-switches/{id}/snmp-config',
      tags: ['Data Sources'],
      summary: 'Show snmp config for cisco switch data source',
      description: 'Show snmp config for cisco switch data source',
    })
    .input(v.object({ id: v.string() }))
    .output(SNMPConfigSchema),
  putDataSourcesCiscoSwitchesIdSnmpConfig: oc
    .route({
      method: 'PUT',
      path: '/data-sources/cisco-switches/{id}/snmp-config',
      tags: ['Data Sources'],
      summary: 'Update snmp config for cisco switch data source',
      description: 'Update snmp config for cisco switch data source',
    })
    .input(
      v.object({
        id: v.string(),
        config_snmp_2c: v.optional(SNMP2cConfigSchema),
        config_snmp_3: v.optional(SNMP3ConfigSchema),
        snmp_enabled: v.optional(v.optional(v.boolean(), false)),
        snmp_version: v.optional(v.picklist(['v2c', 'v3'])),
      }),
    )
    .output(SNMPConfigSchema),
  getDataSourcesDellSwitches: oc
    .route({
      method: 'GET',
      path: '/data-sources/dell-switches',
      tags: ['Data Sources'],
      summary: 'List dell switch data sources',
      description: 'List dell switch data sources',
    })
    .output(DataSourceListResponseSchema),
  postDataSourcesDellSwitches: oc
    .route({
      method: 'POST',
      path: '/data-sources/dell-switches',
      tags: ['Data Sources'],
      summary: 'Create a dell switch data source',
      description: 'Add a dell switch as data source',
      successStatus: 201,
    })
    .input(DellSwitchDataSourceRequestSchema)
    .output(DellSwitchDataSourceSchema),
  getDataSourcesDellSwitchesId: oc
    .route({
      method: 'GET',
      path: '/data-sources/dell-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Show dell switch data source details',
      description: 'Get a dell switch data source details',
    })
    .input(v.object({ id: v.string() }))
    .output(DellSwitchDataSourceSchema),
  putDataSourcesDellSwitchesId: oc
    .route({
      method: 'PUT',
      path: '/data-sources/dell-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Update a dell switch data source',
      description:
        'Update a dell switch data source. Only credentials, nickname and notes can be updated',
    })
    .input(v.object({ id: v.string() }))
    .output(DellSwitchDataSourceSchema),
  deleteDataSourcesDellSwitchesId: oc
    .route({
      method: 'DELETE',
      path: '/data-sources/dell-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Delete a dell switch data source',
      description: 'Delete a data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesDellSwitchesIdDisable: oc
    .route({
      method: 'POST',
      path: '/data-sources/dell-switches/{id}/disable',
      tags: ['Data Sources'],
      summary: 'Disable a dell switch data source',
      description: 'Disable a dell switch data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesDellSwitchesIdEnable: oc
    .route({
      method: 'POST',
      path: '/data-sources/dell-switches/{id}/enable',
      tags: ['Data Sources'],
      summary: 'Enable a dell switch data source',
      description: 'Enable a dell switch data source',
    })
    .input(v.object({ id: v.string() })),
  getDataSourcesDellSwitchesIdSnmpConfig: oc
    .route({
      method: 'GET',
      path: '/data-sources/dell-switches/{id}/snmp-config',
      tags: ['Data Sources'],
      summary: 'Show snmp config for dell switch data source',
      description: 'Show snmp config for dell switch data source',
    })
    .input(v.object({ id: v.string() }))
    .output(SNMPConfigSchema),
  putDataSourcesDellSwitchesIdSnmpConfig: oc
    .route({
      method: 'PUT',
      path: '/data-sources/dell-switches/{id}/snmp-config',
      tags: ['Data Sources'],
      summary: 'Update snmp config for dell switch data source',
      description: 'Update snmp config for dell switch data source',
    })
    .input(
      v.object({
        id: v.string(),
        config_snmp_2c: v.optional(SNMP2cConfigSchema),
        config_snmp_3: v.optional(SNMP3ConfigSchema),
        snmp_enabled: v.optional(v.optional(v.boolean(), false)),
        snmp_version: v.optional(v.picklist(['v2c', 'v3'])),
      }),
    )
    .output(SNMPConfigSchema),
  getDataSourcesHpovManagers: oc
    .route({
      method: 'GET',
      path: '/data-sources/hpov-managers',
      tags: ['Data Sources'],
      summary: 'List hp oneview manager data sources',
      description: 'List hp oneview manager data sources',
    })
    .output(DataSourceListResponseSchema),
  postDataSourcesHpovManagers: oc
    .route({
      method: 'POST',
      path: '/data-sources/hpov-managers',
      tags: ['Data Sources'],
      summary: 'Create a hp oneview manager data source',
      description: 'Add a hp oneview manager data source',
      successStatus: 201,
    })
    .input(HPOneViewManagerDataSourceRequestSchema)
    .output(HPOneViewManagerDataSourceSchema),
  getDataSourcesHpovManagersId: oc
    .route({
      method: 'GET',
      path: '/data-sources/hpov-managers/{id}',
      tags: ['Data Sources'],
      summary: 'Show hp oneview data source details',
      description: 'Show hp oneview data source details',
    })
    .input(v.object({ id: v.string() }))
    .output(HPOneViewManagerDataSourceSchema),
  putDataSourcesHpovManagersId: oc
    .route({
      method: 'PUT',
      path: '/data-sources/hpov-managers/{id}',
      tags: ['Data Sources'],
      summary: 'Update a hp oneview data source',
      description: 'Update a hp oneview data source',
    })
    .input(v.object({ id: v.string() }))
    .output(HPOneViewManagerDataSourceSchema),
  deleteDataSourcesHpovManagersId: oc
    .route({
      method: 'DELETE',
      path: '/data-sources/hpov-managers/{id}',
      tags: ['Data Sources'],
      summary: 'Delete a hp oneview data source',
      description: 'Delete a hp oneview data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesHpovManagersIdDisable: oc
    .route({
      method: 'POST',
      path: '/data-sources/hpov-managers/{id}/disable',
      tags: ['Data Sources'],
      summary: 'Disable a hp oneview data source',
      description: 'Disable a hp oneview data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesHpovManagersIdEnable: oc
    .route({
      method: 'POST',
      path: '/data-sources/hpov-managers/{id}/enable',
      tags: ['Data Sources'],
      summary: 'Enable a hp oneview data source',
      description: 'Enable a hp oneview data source',
    })
    .input(v.object({ id: v.string() })),
  getDataSourcesHpvcManagers: oc
    .route({
      method: 'GET',
      path: '/data-sources/hpvc-managers',
      tags: ['Data Sources'],
      summary: 'List hpvc manager data sources',
      description: 'List hpvc manager data sources',
    })
    .output(DataSourceListResponseSchema),
  postDataSourcesHpvcManagers: oc
    .route({
      method: 'POST',
      path: '/data-sources/hpvc-managers',
      tags: ['Data Sources'],
      summary: 'Create a hpvc manager data source',
      description: 'Add hpvc manager data source',
      successStatus: 201,
    })
    .input(HPVCManagerDataSourceRequestSchema)
    .output(HPVCManagerDataSourceSchema),
  getDataSourcesHpvcManagersId: oc
    .route({
      method: 'GET',
      path: '/data-sources/hpvc-managers/{id}',
      tags: ['Data Sources'],
      summary: 'Show hpvc data source details',
      description: 'Show hpvc data source details',
    })
    .input(v.object({ id: v.string() }))
    .output(HPVCManagerDataSourceSchema),
  putDataSourcesHpvcManagersId: oc
    .route({
      method: 'PUT',
      path: '/data-sources/hpvc-managers/{id}',
      tags: ['Data Sources'],
      summary: 'Update a hpvc manager data source',
      description: 'Update a hpvc manager data source',
    })
    .input(v.object({ id: v.string() }))
    .output(HPVCManagerDataSourceSchema),
  deleteDataSourcesHpvcManagersId: oc
    .route({
      method: 'DELETE',
      path: '/data-sources/hpvc-managers/{id}',
      tags: ['Data Sources'],
      summary: 'Delete a hpvc manager data source',
      description: 'Delete a hpvc manager data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesHpvcManagersIdDisable: oc
    .route({
      method: 'POST',
      path: '/data-sources/hpvc-managers/{id}/disable',
      tags: ['Data Sources'],
      summary: 'Disable a hpvc manager data source',
      description: 'Disable a hpvc manager data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesHpvcManagersIdEnable: oc
    .route({
      method: 'POST',
      path: '/data-sources/hpvc-managers/{id}/enable',
      tags: ['Data Sources'],
      summary: 'Enable a hpvc manager data source',
      description: 'Enable a hpvc manager data source',
    })
    .input(v.object({ id: v.string() })),
  getDataSourcesJuniperSwitches: oc
    .route({
      method: 'GET',
      path: '/data-sources/juniper-switches',
      tags: ['Data Sources'],
      summary: 'List juniper switch data sources',
      description: 'List juniper switch data sources',
    })
    .output(DataSourceListResponseSchema),
  postDataSourcesJuniperSwitches: oc
    .route({
      method: 'POST',
      path: '/data-sources/juniper-switches',
      tags: ['Data Sources'],
      summary: 'Add a juniper switch as data source',
      description: 'Add switch Datasource',
      successStatus: 201,
    })
    .input(JuniperSwitchDataSourceRequestSchema)
    .output(JuniperSwitchDataSourceSchema),
  getDataSourcesJuniperSwitchesId: oc
    .route({
      method: 'GET',
      path: '/data-sources/juniper-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Show juniper switch data source details',
      description: 'Show juniper switch data source details',
    })
    .input(v.object({ id: v.string() }))
    .output(JuniperSwitchDataSourceSchema),
  putDataSourcesJuniperSwitchesId: oc
    .route({
      method: 'PUT',
      path: '/data-sources/juniper-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Update a juniper switch data source',
      description: 'Update a juniper switch data source',
    })
    .input(v.object({ id: v.string() }))
    .output(JuniperSwitchDataSourceSchema),
  deleteDataSourcesJuniperSwitchesId: oc
    .route({
      method: 'DELETE',
      path: '/data-sources/juniper-switches/{id}',
      tags: ['Data Sources'],
      summary: 'Delete a juniper switch data source',
      description: 'Delete a juniper switch data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesJuniperSwitchesIdDisable: oc
    .route({
      method: 'POST',
      path: '/data-sources/juniper-switches/{id}/disable',
      tags: ['Data Sources'],
      summary: 'Disable a juniper switch data source',
      description: 'Disable a juniper switch data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesJuniperSwitchesIdEnable: oc
    .route({
      method: 'POST',
      path: '/data-sources/juniper-switches/{id}/enable',
      tags: ['Data Sources'],
      summary: 'Enable a juniper switch data source',
      description: 'Enable a juniper switch data source',
    })
    .input(v.object({ id: v.string() })),
  getDataSourcesJuniperSwitchesIdSnmpConfig: oc
    .route({
      method: 'GET',
      path: '/data-sources/juniper-switches/{id}/snmp-config',
      tags: ['Data Sources'],
      summary: 'Show snmp config for juniper switch data source',
      description: 'Show snmp config for juniper switch data source',
    })
    .input(v.object({ id: v.string() }))
    .output(SNMPConfigSchema),
  putDataSourcesJuniperSwitchesIdSnmpConfig: oc
    .route({
      method: 'PUT',
      path: '/data-sources/juniper-switches/{id}/snmp-config',
      tags: ['Data Sources'],
      summary: 'Update snmp config for a juniper switch data source',
      description: 'Update snmp config for a juniper switch data source',
    })
    .input(
      v.object({
        id: v.string(),
        config_snmp_2c: v.optional(SNMP2cConfigSchema),
        config_snmp_3: v.optional(SNMP3ConfigSchema),
        snmp_enabled: v.optional(v.optional(v.boolean(), false)),
        snmp_version: v.optional(v.picklist(['v2c', 'v3'])),
      }),
    )
    .output(SNMPConfigSchema),
  getDataSourcesNsxvManagers: oc
    .route({
      method: 'GET',
      path: '/data-sources/nsxv-managers',
      tags: ['Data Sources'],
      summary: 'List nsx-v manager data sources',
      description: 'List nsx-v manager data sources',
    })
    .output(DataSourceListResponseSchema),
  postDataSourcesNsxvManagers: oc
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
    .output(NSXVManagerDataSourceSchema),
  getDataSourcesNsxvManagersId: oc
    .route({
      method: 'GET',
      path: '/data-sources/nsxv-managers/{id}',
      tags: ['Data Sources'],
      summary: 'Show nsx-v manager data source details',
      description: 'Show nsx-v manager data source details',
    })
    .input(v.object({ id: v.string() }))
    .output(NSXVManagerDataSourceSchema),
  putDataSourcesNsxvManagersId: oc
    .route({
      method: 'PUT',
      path: '/data-sources/nsxv-managers/{id}',
      tags: ['Data Sources'],
      summary: 'Update a nsx-v manager data source',
      description: 'Update a nsx-v manager data source',
    })
    .input(v.object({ id: v.string() }))
    .output(NSXVManagerDataSourceSchema),
  deleteDataSourcesNsxvManagersId: oc
    .route({
      method: 'DELETE',
      path: '/data-sources/nsxv-managers/{id}',
      tags: ['Data Sources'],
      summary: 'Delete a nsx-v manager data source',
      description: 'Delete a nsx-v manager data source',
    })
    .input(v.object({ id: v.string() })),
  getDataSourcesNsxvManagersIdControllerCluster: oc
    .route({
      method: 'GET',
      path: '/data-sources/nsxv-managers/{id}/controller-cluster',
      tags: ['Data Sources'],
      summary: 'Show nsx controller-cluster details',
      description: 'Show nsx controller-cluster details',
    })
    .input(v.object({ id: v.string() }))
    .output(NSXControllerDataCollectionSchema),
  putDataSourcesNsxvManagersIdControllerCluster: oc
    .route({
      method: 'PUT',
      path: '/data-sources/nsxv-managers/{id}/controller-cluster',
      tags: ['Data Sources'],
      summary: 'Update nsx controller-cluster details',
      description: 'Update nsx controller-cluster details',
    })
    .input(
      v.object({
        id: v.string(),
        controller_password: v.optional(v.string()),
        enabled: v.optional(v.optional(v.boolean(), false)),
      }),
    )
    .output(NSXControllerDataCollectionSchema),
  postDataSourcesNsxvManagersIdDisable: oc
    .route({
      method: 'POST',
      path: '/data-sources/nsxv-managers/{id}/disable',
      tags: ['Data Sources'],
      summary: 'Disable a nsx-v manager data source',
      description: 'Disable a nsx-v manager data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesNsxvManagersIdEnable: oc
    .route({
      method: 'POST',
      path: '/data-sources/nsxv-managers/{id}/enable',
      tags: ['Data Sources'],
      summary: 'Enable a nsx-v manager data source',
      description: 'Enable a nsx-v manager data source',
    })
    .input(v.object({ id: v.string() })),
  getDataSourcesPanoramaFirewalls: oc
    .route({
      method: 'GET',
      path: '/data-sources/panorama-firewalls',
      tags: ['Data Sources'],
      summary: 'List panorama firewall data sources',
      description: 'List panorama firewall data sources',
    })
    .output(DataSourceListResponseSchema),
  postDataSourcesPanoramaFirewalls: oc
    .route({
      method: 'POST',
      path: '/data-sources/panorama-firewalls',
      tags: ['Data Sources'],
      summary: 'Create panorama firewall data source',
      description: 'Add panorama firewall as data source',
      successStatus: 201,
    })
    .input(PanFirewallDataSourceRequestSchema)
    .output(PanFirewallDataSourceSchema),
  getDataSourcesPanoramaFirewallsId: oc
    .route({
      method: 'GET',
      path: '/data-sources/panorama-firewalls/{id}',
      tags: ['Data Sources'],
      summary: 'Show panorama firewall data source details',
      description: 'Show panorama firewall data source details',
    })
    .input(v.object({ id: v.string() }))
    .output(PanFirewallDataSourceSchema),
  putDataSourcesPanoramaFirewallsId: oc
    .route({
      method: 'PUT',
      path: '/data-sources/panorama-firewalls/{id}',
      tags: ['Data Sources'],
      summary: 'Update a panorama firewall data source',
      description: 'Update a panorama firewall data source',
    })
    .input(v.object({ id: v.string() }))
    .output(PanFirewallDataSourceSchema),
  deleteDataSourcesPanoramaFirewallsId: oc
    .route({
      method: 'DELETE',
      path: '/data-sources/panorama-firewalls/{id}',
      tags: ['Data Sources'],
      summary: 'Delete a panorama firewall data source',
      description: 'Delete a panorama firewall data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesPanoramaFirewallsIdDisable: oc
    .route({
      method: 'POST',
      path: '/data-sources/panorama-firewalls/{id}/disable',
      tags: ['Data Sources'],
      summary: 'Disable a panorama firewall data source',
      description: 'Disable a panorama firewall data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesPanoramaFirewallsIdEnable: oc
    .route({
      method: 'POST',
      path: '/data-sources/panorama-firewalls/{id}/enable',
      tags: ['Data Sources'],
      summary: 'Enable a panorama firewall data source',
      description: 'Enable a panorama firewall data source',
    })
    .input(v.object({ id: v.string() })),
  getDataSourcesUcsManagers: oc
    .route({
      method: 'GET',
      path: '/data-sources/ucs-managers',
      tags: ['Data Sources'],
      summary: 'List ucs manager data sources',
      description: 'List ucs manager data sources',
    })
    .output(DataSourceListResponseSchema),
  postDataSourcesUcsManagers: oc
    .route({
      method: 'POST',
      path: '/data-sources/ucs-managers',
      tags: ['Data Sources'],
      summary: 'Create an ucs manager data source',
      description: 'Add an ucs manager as data source',
      successStatus: 201,
    })
    .input(UCSManagerDataSourceRequestSchema)
    .output(UCSManagerDataSourceSchema),
  getDataSourcesUcsManagersId: oc
    .route({
      method: 'GET',
      path: '/data-sources/ucs-managers/{id}',
      tags: ['Data Sources'],
      summary: 'Show ucs manager data source details',
      description: 'Show ucs manager data source details',
    })
    .input(v.object({ id: v.string() }))
    .output(UCSManagerDataSourceSchema),
  putDataSourcesUcsManagersId: oc
    .route({
      method: 'PUT',
      path: '/data-sources/ucs-managers/{id}',
      tags: ['Data Sources'],
      summary: 'Update an ucs manager data source',
      description: 'Update an ucs manager data source',
    })
    .input(v.object({ id: v.string() }))
    .output(UCSManagerDataSourceSchema),
  deleteDataSourcesUcsManagersId: oc
    .route({
      method: 'DELETE',
      path: '/data-sources/ucs-managers/{id}',
      tags: ['Data Sources'],
      summary: 'Delete an ucs manager data source',
      description: 'Delete an ucs manager data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesUcsManagersIdDisable: oc
    .route({
      method: 'POST',
      path: '/data-sources/ucs-managers/{id}/disable',
      tags: ['Data Sources'],
      summary: 'Disable an ucs manager data source',
      description: 'Disable an ucs manager data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesUcsManagersIdEnable: oc
    .route({
      method: 'POST',
      path: '/data-sources/ucs-managers/{id}/enable',
      tags: ['Data Sources'],
      summary: 'Enable an ucs manager data source',
      description: 'Enable an ucs manager data source',
    })
    .input(v.object({ id: v.string() })),
  getDataSourcesUcsManagersIdSnmpConfig: oc
    .route({
      method: 'GET',
      path: '/data-sources/ucs-managers/{id}/snmp-config',
      tags: ['Data Sources'],
      summary: 'Show snmp config for ucs fabric interconnects',
      description: 'Show snmp config for ucs fabric interconnects',
    })
    .input(v.object({ id: v.string() }))
    .output(SNMPConfigSchema),
  putDataSourcesUcsManagersIdSnmpConfig: oc
    .route({
      method: 'PUT',
      path: '/data-sources/ucs-managers/{id}/snmp-config',
      tags: ['Data Sources'],
      summary: 'Update snmp config for ucs fabric interconnects',
      description: 'Update snmp config for ucs fabric interconnects',
    })
    .input(
      v.object({
        id: v.string(),
        config_snmp_2c: v.optional(SNMP2cConfigSchema),
        config_snmp_3: v.optional(SNMP3ConfigSchema),
        snmp_enabled: v.optional(v.optional(v.boolean(), false)),
        snmp_version: v.optional(v.picklist(['v2c', 'v3'])),
      }),
    )
    .output(SNMPConfigSchema),
  getDataSourcesVcenters: oc
    .route({
      method: 'GET',
      path: '/data-sources/vcenters',
      tags: ['Data Sources'],
      summary: 'List vCenter data sources',
      description: 'List vCenter data sources',
    })
    .output(DataSourceListResponseSchema),
  postDataSourcesVcenters: oc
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
    .output(VCenterDataSourceSchema),
  getDataSourcesVcentersId: oc
    .route({
      method: 'GET',
      path: '/data-sources/vcenters/{id}',
      tags: ['Data Sources'],
      summary: 'Show vCenter data source details',
      description: 'Show vCenter data source details',
    })
    .input(v.object({ id: v.string() }))
    .output(VCenterDataSourceSchema),
  putDataSourcesVcentersId: oc
    .route({
      method: 'PUT',
      path: '/data-sources/vcenters/{id}',
      tags: ['Data Sources'],
      summary: 'Update a vCenter data source.',
      description:
        'Update a vcenter data source. Only nickname, notes and credentials can be updated.',
    })
    .input(v.object({ id: v.string() }))
    .output(VCenterDataSourceSchema),
  deleteDataSourcesVcentersId: oc
    .route({
      method: 'DELETE',
      path: '/data-sources/vcenters/{id}',
      tags: ['Data Sources'],
      summary: 'Delete a vCenter data source',
      description: 'Delete a data source',
      successStatus: 204,
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesVcentersIdDisable: oc
    .route({
      method: 'POST',
      path: '/data-sources/vcenters/{id}/disable',
      tags: ['Data Sources'],
      summary: 'Disable a vCenter data source',
      description: 'Disable a vCenter data source',
    })
    .input(v.object({ id: v.string() })),
  postDataSourcesVcentersIdEnable: oc
    .route({
      method: 'POST',
      path: '/data-sources/vcenters/{id}/enable',
      tags: ['Data Sources'],
      summary: 'Enable a vCenter data source',
      description: 'Enable a vCenter data source',
    })
    .input(v.object({ id: v.string() })),
  getEntitiesClusters: oc
    .route({
      method: 'GET',
      path: '/entities/clusters',
      tags: ['Entities'],
      summary: 'List clusters',
      description: 'List clusters',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesClustersId: oc
    .route({
      method: 'GET',
      path: '/entities/clusters/{id}',
      tags: ['Entities'],
      summary: 'Show cluster details',
      description: 'Show cluster details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(ClusterSchema),
  getEntitiesDatastores: oc
    .route({
      method: 'GET',
      path: '/entities/datastores',
      tags: ['Entities'],
      summary: 'List datastores',
      description: 'List datastores',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesDatastoresId: oc
    .route({
      method: 'GET',
      path: '/entities/datastores/{id}',
      tags: ['Entities'],
      summary: 'Show datastore details',
      description: 'Show datastore details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(DatastoreSchema),
  getEntitiesDistributedVirtualPortgroups: oc
    .route({
      method: 'GET',
      path: '/entities/distributed-virtual-portgroups',
      tags: ['Entities'],
      summary: 'List distributed virtual portgroups',
      description: 'List distributed virtual portgroups',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesDistributedVirtualPortgroupsId: oc
    .route({
      method: 'GET',
      path: '/entities/distributed-virtual-portgroups/{id}',
      tags: ['Entities'],
      summary: 'Show distributed virtual portgroup details',
      description: 'Show distributed virtual portgroup details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(DistributedVirtualPortgroupSchema),
  getEntitiesDistributedVirtualSwitches: oc
    .route({
      method: 'GET',
      path: '/entities/distributed-virtual-switches',
      tags: ['Entities'],
      summary: 'List distributed virtual switches',
      description: 'List distributed virtual switches',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesDistributedVirtualSwitchesId: oc
    .route({
      method: 'GET',
      path: '/entities/distributed-virtual-switches/{id}',
      tags: ['Entities'],
      summary: 'Show distributed virtual switch details',
      description: 'Show distributed virtual switch details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(DistributedVirtualSwitchSchema),
  getEntitiesFirewallRules: oc
    .route({
      method: 'GET',
      path: '/entities/firewall-rules',
      tags: ['Entities'],
      summary: 'List firewall rules',
      description: 'List firewall rules',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesFirewallRulesId: oc
    .route({
      method: 'GET',
      path: '/entities/firewall-rules/{id}',
      tags: ['Entities'],
      summary: 'Show firewall rule details',
      description: 'Show firewall rule details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseFirewallRuleSchema),
  getEntitiesFirewalls: oc
    .route({
      method: 'GET',
      path: '/entities/firewalls',
      tags: ['Entities'],
      summary: 'List firewalls',
      description: 'List firewalls',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesFirewallsId: oc
    .route({
      method: 'GET',
      path: '/entities/firewalls/{id}',
      tags: ['Entities'],
      summary: 'Show firewall details',
      description: 'Show firewall details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseFirewallRuleSchema),
  getEntitiesFlows: oc
    .route({
      method: 'GET',
      path: '/entities/flows',
      tags: ['Entities'],
      summary: 'List flows',
      description: 'List flows',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesFlowsId: oc
    .route({
      method: 'GET',
      path: '/entities/flows/{id}',
      tags: ['Entities'],
      summary: 'Show flow details',
      description: 'Show flow details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(FlowSchema),
  getEntitiesFolders: oc
    .route({
      method: 'GET',
      path: '/entities/folders',
      tags: ['Entities'],
      summary: 'List folders',
      description: 'List folders',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesFoldersId: oc
    .route({
      method: 'GET',
      path: '/entities/folders/{id}',
      tags: ['Entities'],
      summary: 'Show folder details',
      description: 'Show folder details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(FolderSchema),
  getEntitiesHosts: oc
    .route({
      method: 'GET',
      path: '/entities/hosts',
      tags: ['Entities'],
      summary: 'List hosts',
      description: 'List hosts',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesHostsId: oc
    .route({
      method: 'GET',
      path: '/entities/hosts/{id}',
      tags: ['Entities'],
      summary: 'Show host details',
      description: 'Show host details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(HostSchema),
  getEntitiesIpSets: oc
    .route({
      method: 'GET',
      path: '/entities/ip-sets',
      tags: ['Entities'],
      summary: 'List ip sets',
      description: 'List ip sets',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesIpSetsId: oc
    .route({
      method: 'GET',
      path: '/entities/ip-sets/{id}',
      tags: ['Entities'],
      summary: 'Show ip set details',
      description: 'Show ip set details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseIPSetSchema),
  getEntitiesLayer2Networks: oc
    .route({
      method: 'GET',
      path: '/entities/layer2-networks',
      tags: ['Entities'],
      summary: 'List layer2 networks',
      description: 'List layer2 networks',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesLayer2NetworksId: oc
    .route({
      method: 'GET',
      path: '/entities/layer2-networks/{id}',
      tags: ['Entities'],
      summary: 'Show layer2 network details',
      description: 'Show layer2 network details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseL2NetworkSchema),
  postEntitiesNames: oc
    .route({
      method: 'POST',
      path: '/entities/names',
      tags: ['Entities'],
      summary: 'Get names for entities',
      description: 'Get names for entities.Limit of 1000 entities in a single request.',
    })
    .input(NamesRequestSchema)
    .output(NamesResponseSchema),
  getEntitiesNamesId: oc
    .route({
      method: 'GET',
      path: '/entities/names/{id}',
      tags: ['Entities'],
      summary: 'Get name of an entity',
      description: 'Get name of an entity',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(EntityNameSchema),
  getEntitiesNsxManagers: oc
    .route({
      method: 'GET',
      path: '/entities/nsx-managers',
      tags: ['Entities'],
      summary: 'List nsx managers',
      description: 'List nsx managers',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesNsxManagersId: oc
    .route({
      method: 'GET',
      path: '/entities/nsx-managers/{id}',
      tags: ['Entities'],
      summary: 'Show nsx manager details',
      description: 'Show nsx manager details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseNSXManagerSchema),
  getEntitiesProblems: oc
    .route({
      method: 'GET',
      path: '/entities/problems',
      tags: ['Entities'],
      summary: 'List problems',
      description: 'List problem events.',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesProblemsId: oc
    .route({
      method: 'GET',
      path: '/entities/problems/{id}',
      tags: ['Entities'],
      summary: 'Show problem details',
      description: 'Show problem event details.',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(ProblemEventSchema),
  getEntitiesSecurityGroups: oc
    .route({
      method: 'GET',
      path: '/entities/security-groups',
      tags: ['Entities'],
      summary: 'List security groups',
      description: 'List security groups',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesSecurityGroupsId: oc
    .route({
      method: 'GET',
      path: '/entities/security-groups/{id}',
      tags: ['Entities'],
      summary: 'Show security group details',
      description: 'Show security group details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseSecurityGroupSchema),
  getEntitiesSecurityTags: oc
    .route({
      method: 'GET',
      path: '/entities/security-tags',
      tags: ['Entities'],
      summary: 'List security tags',
      description: 'List security tags',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesSecurityTagsId: oc
    .route({
      method: 'GET',
      path: '/entities/security-tags/{id}',
      tags: ['Entities'],
      summary: 'Show security tag details',
      description: 'Show security tag details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(SecurityTagSchema),
  getEntitiesServiceGroups: oc
    .route({
      method: 'GET',
      path: '/entities/service-groups',
      tags: ['Entities'],
      summary: 'List service groups',
      description: 'List service groups',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesServiceGroupsId: oc
    .route({
      method: 'GET',
      path: '/entities/service-groups/{id}',
      tags: ['Entities'],
      summary: 'Show service group details',
      description: 'Show service group details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseServiceGroupSchema),
  getEntitiesServices: oc
    .route({
      method: 'GET',
      path: '/entities/services',
      tags: ['Entities'],
      summary: 'List services',
      description: 'List services',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesServicesId: oc
    .route({
      method: 'GET',
      path: '/entities/services/{id}',
      tags: ['Entities'],
      summary: 'Show service details',
      description: 'Show service details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseServiceSchema),
  getEntitiesVcDatacenters: oc
    .route({
      method: 'GET',
      path: '/entities/vc-datacenters',
      tags: ['Entities'],
      summary: 'List vCenter datacenters',
      description: 'List vCenter datacenters',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesVcDatacentersId: oc
    .route({
      method: 'GET',
      path: '/entities/vc-datacenters/{id}',
      tags: ['Entities'],
      summary: 'Show vCenter datacenter details',
      description: 'Show vCenter datacenter details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(VCDatacenterSchema),
  getEntitiesVcenterManagers: oc
    .route({
      method: 'GET',
      path: '/entities/vcenter-managers',
      tags: ['Entities'],
      summary: 'List vCenter managers',
      description: 'List vCenter managers',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesVcenterManagersId: oc
    .route({
      method: 'GET',
      path: '/entities/vcenter-managers/{id}',
      tags: ['Entities'],
      summary: 'Show vCenter manager details',
      description: 'Show vCenter manager details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(VCenterManagerSchema),
  getEntitiesVmknics: oc
    .route({
      method: 'GET',
      path: '/entities/vmknics',
      tags: ['Entities'],
      summary: 'List vmknics',
      description: 'List vmknics',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesVmknicsId: oc
    .route({
      method: 'GET',
      path: '/entities/vmknics/{id}',
      tags: ['Entities'],
      summary: 'Show vmknic details',
      description: 'Show vmknic details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(VmknicSchema),
  getEntitiesVms: oc
    .route({
      method: 'GET',
      path: '/entities/vms',
      tags: ['Entities'],
      summary: 'List vms',
      description: 'List vms',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesVmsId: oc
    .route({
      method: 'GET',
      path: '/entities/vms/{id}',
      tags: ['Entities'],
      summary: 'Show vm details',
      description: 'Show vm details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseVirtualMachineSchema),
  getEntitiesVnics: oc
    .route({
      method: 'GET',
      path: '/entities/vnics',
      tags: ['Entities'],
      summary: 'List vnics',
      description: 'List vnics',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseWithTimeSchema),
  getEntitiesVnicsId: oc
    .route({
      method: 'GET',
      path: '/entities/vnics/{id}',
      tags: ['Entities'],
      summary: 'Show vnic details',
      description: 'Show vnic details',
    })
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseVnicSchema),
  getGroupsApplications: oc
    .route({
      method: 'GET',
      path: '/groups/applications',
      tags: ['Applications'],
      summary: 'List applications',
      description: 'List applications',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        cursor: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(PagedListResponseSchema),
  postGroupsApplications: oc
    .route({
      method: 'POST',
      path: '/groups/applications',
      tags: ['Applications'],
      summary: 'Create an application',
      description:
        'Application is a group of tiers. A tier is a group of virtual machines based on membership criteria. Tiers are bound to single\napplication. An application name is unique and should not conflict with another application name.',
      successStatus: 201,
    })
    .input(ApplicationRequestSchema)
    .output(ApplicationSchema),
  getGroupsApplicationsId: oc
    .route({
      method: 'GET',
      path: '/groups/applications/{id}',
      tags: ['Applications'],
      summary: 'Show application details',
      description: 'Show application details',
    })
    .input(v.object({ id: v.string() }))
    .output(ApplicationSchema),
  deleteGroupsApplicationsId: oc
    .route({
      method: 'DELETE',
      path: '/groups/applications/{id}',
      tags: ['Applications'],
      summary: 'Delete an application',
      description:
        'Deleting an application deletes all the tiers of the application along with the application',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() })),
  getGroupsApplicationsIdTiers: oc
    .route({
      method: 'GET',
      path: '/groups/applications/{id}/tiers',
      tags: ['Applications'],
      summary: 'List tiers of an application',
      description: 'List tiers of an application',
    })
    .input(v.object({ id: v.string() }))
    .output(TierListResponseSchema),
  postGroupsApplicationsIdTiers: oc
    .route({
      method: 'POST',
      path: '/groups/applications/{id}/tiers',
      tags: ['Applications'],
      summary: 'Create tier in application',
      description:
        'Create a tier of an application by with specified membership criteria. The membership criteria id defined in terms of\nvirtual machines or ip addresses/subnet. Please refer to API Guide on how to construct membership criteria.',
      successStatus: 201,
    })
    .input(
      v.object({
        id: v.string(),
        group_membership_criteria: v.optional(v.array(GroupMembershipCriteriaSchema)),
        name: v.optional(v.string()),
      }),
    )
    .output(TierSchema),
  getGroupsApplicationsIdTiersTierId: oc
    .route({
      method: 'GET',
      path: '/groups/applications/{id}/tiers/{tier-id}',
      tags: ['Applications'],
      summary: 'Show tier details',
      description: 'Show tier details',
    })
    .input(v.object({ id: v.string(), 'tier-id': v.string() }))
    .output(TierSchema),
  deleteGroupsApplicationsIdTiersTierId: oc
    .route({
      method: 'DELETE',
      path: '/groups/applications/{id}/tiers/{tier-id}',
      tags: ['Applications'],
      summary: 'Delete tier',
      description: 'Delete tier of an application',
      successStatus: 204,
    })
    .input(v.object({ id: v.string(), 'tier-id': v.string() })),
  getGroupsTiersTierId: oc
    .route({
      method: 'GET',
      path: '/groups/tiers/{tier-id}',
      tags: ['Applications'],
      summary: 'Show tier details',
      description: 'Show tier details',
    })
    .input(v.object({ 'tier-id': v.string() }))
    .output(TierSchema),
  getInfoVersion: oc
    .route({
      method: 'GET',
      path: '/info/version',
      tags: ['Info'],
      summary: 'Show version info',
      description: 'Show version info',
    })
    .output(VersionResponseSchema),
  getInfraNodes: oc
    .route({
      method: 'GET',
      path: '/infra/nodes',
      tags: ['Infrastructure'],
      summary: 'List nodes',
      description:
        'Get list of infrastructure nodes. Only admin users can retrieve this information.',
    })
    .output(NodeListResultSchema),
  getInfraNodesId: oc
    .route({
      method: 'GET',
      path: '/infra/nodes/{id}',
      tags: ['Infrastructure'],
      summary: 'Show node details',
      description:
        'Get details of infrastructure nodes. Only admin users can get this information. The proxy id is\nrequired for adding a data source for selecting appropriate proxy node to add the data source.',
    })
    .input(v.object({ id: v.string() }))
    .output(NodeSchema),
  postMicroSegRecommendedRules: oc
    .route({
      method: 'POST',
      path: '/micro-seg/recommended-rules',
      tags: ['Microsegmentation'],
      summary: 'Get logical recommended rules',
      description:
        'Get recommended firewall rules based on the flow data gathered by vRealize Network Insight.\nThis API provides service to retrieve recommended rules based on flow traffic that is observed between\ntwo groups OR for a single group based on all the inbound and outboud traffic for that group.\nIn case two groups are provided, both the groups should be of same type.\nCurrently supported groups are Application, Tier, NSXSecurityGroup, EC2SecurityGroup.',
      successDescription: 'Success',
    })
    .input(RecommendedRulesRequestSchema)
    .output(RecommendedRulesSchema),
  postMicroSegRecommendedRulesNsx: oc
    .route({
      method: 'POST',
      path: '/micro-seg/recommended-rules/nsx',
      tags: ['Microsegmentation'],
      summary: 'Export recommended rules for NSX-V',
      description:
        'Export recommended firewall rules based on the flow data gathered by vRealize Network Insight in NSX-V compatible\nformat',
      successDescription: 'Success',
    })
    .input(RecommendedRulesRequestSchema),
  postSearch: oc
    .route({
      method: 'POST',
      path: '/search',
      tags: ['Search'],
      summary: 'Search entities',
      description:
        'Using search API you can search vRealize Network Insight entities by specifying entity type and filter expression.\nA filter expression is a predicate expression (similar to SQL where clause) used to define the search criteria.\nPlease refer to API Guide on details of how to construct filter expression. A successful search request will return a\nlist of entity ids that matches the search criteria.',
      successDescription: 'Success',
    })
    .input(SearchRequestSchema)
    .output(PagedListResponseWithTimeSchema),
}
