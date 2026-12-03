import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AcctServerSchema,
  AdminSchema,
  AlarmSchema,
  AlarmtemplateSchema,
  AnomalySchema,
  ApAeroscoutSchema,
  ApBleSchema,
  ApIotSchema,
  ApIpSchema,
  ApLedSchema,
  ApMeshSchema,
  ApPortConfigSchema,
  ApRadioBandSchema,
  ApRadioSchema,
  ApSwitchSchema,
  ApUsbSchema,
  ApitokenSchema,
  AptemplateSchema,
  AssetFilterSchema,
  AssetOfInterestSchema,
  AssetSchema,
  AuthServerSchema,
  AutoPreemptionSchema,
  BeaconSchema,
  CoaServerSchema,
  ConstDeviceApSchema,
  ConstDeviceGatewaySchema,
  ConstDeviceSwitchSchema,
  ConstDeviceUnknownSchema,
  CurdUiSettingsSchema,
  DeliverySchema,
  DeviceApSchema,
  DeviceGatewaySchema,
  DeviceOtherSchema,
  DeviceSearchApSchema,
  DeviceSearchSwitchGatewaySchema,
  DeviceSwitchSchema,
  DeviceSwitchVcSchema,
  DeviceUpgradeResponseSchema,
  DeviceprofileSchema,
  EventCallSchema,
  EventsClientSchema,
  EventsDeviceApSchema,
  EventsRogueSchema,
  EventsSkyatpSchema,
  GatewaytemplateSchema,
  GatewaytemplateTunnelConfigsSchema,
  GuestSchema,
  InventorySchema,
  JunosBgpConfigSchema,
  JunosDhcpSnoopingSchema,
  JunosEvpnOptionsSchema,
  JunosEvpnTopologySchema,
  JunosIdpConfigSchema,
  JunosNetworksSchema,
  JunosOobIpConfigSchema,
  JunosOspfAreasSchema,
  JunosPortConfigGatewaySchema,
  JunosPortUsagesDynamicSchema,
  JunosPortUsagesSchema,
  JunosRadiusConfigSchema,
  JunosRoutingPolicySchema,
  JunosSnmpConfigSchema,
  JunosVrfInstanceSchema,
  JunosVrrpGroupSchema,
  LicenseSchema,
  MapNodeSchema,
  MapSchema,
  ModelObjectEmailSchema,
  MspSchema,
  MxclusterNacSchema,
  MxclusterRadsecSchema,
  MxclusterSchema,
  MxedgeDasSchema,
  MxedgeMgmtSchema,
  MxedgeSchema,
  MxedgeUpgradeResponseSchema,
  MxtunnelSchema,
  NacRuleMatchingSchema,
  NacRuleSchema,
  NacTagSchema,
  NetworkSchema,
  NetworktemplateSchema,
  OauthAppStatusSchema,
  OrgAutoRulesSchema,
  OrgDeviceUpgradeResponseSchema,
  OrgInfoSchema,
  OrgSchema,
  OrgSettingSchema,
  OrgSiteSleWanResponseSchema,
  OrgSiteSleWifiResponseSchema,
  OrgSiteSleWiredResponseSchema,
  OrggroupSchema,
  PortalTemplateSchema,
  PrivilegesSchema,
  PskPortalSchema,
  PskSchema,
  RadsecSchema,
  RemoteSyslogSchema,
  ResponseInventorySchema,
  RfdiagResponseSchema,
  RftemplateSchema,
  RrmSchema,
  RssizoneSchema,
  SdkinviteSchema,
  SdktemplateSchema,
  SecpolicySchema,
  ServicePolicySchema,
  ServiceSchema,
  SimpleAlertSchema,
  SiteAutoUpgradeSchema,
  SiteEngagementSchema,
  SiteGatewaySchema,
  SiteMxtunnelSchema,
  SiteOccupancyAnalyticsSchema,
  SiteRogueSchema,
  SiteSchema,
  SiteSettingSchema,
  SiteSsrSchema,
  SiteSwitchSchema,
  SiteTuntermMonitoringSchema,
  SiteWidsSchema,
  SiteWifiSchema,
  SiteZoneOccupancyAlertSchema,
  SitegroupSchema,
  SitetemplateSchema,
  SleClassifierSummarySchema,
  SleHistogramSchema,
  SleImpactSummarySchema,
  SleImpactedApplicationsSchema,
  SleImpactedApsSchema,
  SleImpactedChassisSchema,
  SleImpactedClientsSchema,
  SleImpactedGatewaysSchema,
  SleImpactedInterfacesSchema,
  SleImpactedSwitchesSchema,
  SleImpactedUsersSchema,
  SleSummarySchema,
  SleThresholdSchema,
  SsoSchema,
  SsoroleSchema,
  SsrUpgradeResponseSchema,
  StatsAssetSchema,
  StatsBeaconSchema,
  StatsBgpSchema,
  StatsCallSchema,
  StatsClientDetailSchema,
  StatsClientSchema,
  StatsClientWiredSchema,
  StatsDeviceApSchema,
  StatsDeviceGatewaySchema,
  StatsDeviceOtherSchema,
  StatsDeviceSwitchSchema,
  StatsMxedgeSchema,
  StatsMxtunnelSchema,
  StatsOrgSchema,
  StatsSdkclientDetailsSchema,
  StatsSdkclientSchema,
  StatsSiteSchema,
  StatsSwitchPortSchema,
  StatsUnconnectedClientsSchema,
  StatsWantunnelSchema,
  StatsWxruleSchema,
  StatsZoneDetailsSchema,
  StatsZoneSchema,
  TacacsSchema,
  TemplateGatewayMatchingSchema,
  TemplateSchema,
  TemplateSwitchMatchingSchema,
  TicketSchema,
  VbeaconSchema,
  VpnSchema,
  WebhookSchema,
  WiredClientResponseSchema,
  WlanAirwatchSchema,
  WlanAppQosSchema,
  WlanAuthSchema,
  WlanBonjourSchema,
  WlanCiscoCwaSchema,
  WlanDataratesSchema,
  WlanHotspot20Schema,
  WlanPortalSchema,
  WlanSchema,
  WxlanRuleSchema,
  WxlanTagSchema,
  WxlanTunnelSchema,
  ZoneSchema,
} from '../components'

export const getApiV1ConstAlarmDefs = os
  .route({
    method: 'GET',
    path: '/api/v1/const/alarm_defs',
    tags: ['Constants'],
    summary: 'getAlarmDefinitions',
    description:
      'Get brief definitions of all the supported alarm types.  The example field contains an example payload as you would recieve in the alarm webhook output.',
  })
  .output(
    type(
      type(
        type({
          display: type('string').describe('Description of the alarm type'),
          fields: type('string[]').describe(
            'List of fields available in an alarm details payload (in REST APIs & Webhooks); e.g. `aps`, `switches`, `gateways`, `hostnames`, `ssids`, `bssids`',
          ),
          group: type('string').describe('Group to which the alarm belongs'),
          key: type('string').describe('Key name of an alarm type'),
          'marvis_suggestion_category?': type('string').describe(
            'Marvis defined category to which the alarm belongs',
          ),
          severity: type('string').describe('Severity of the alarm'),
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstApChannels = os
  .route({
    method: 'GET',
    path: '/api/v1/const/ap_channels',
    tags: ['Constants'],
    summary: 'getApChannels',
    description: 'Get List of Available channels per country code',
  })
  .input(type({ 'country_code?': type('string').and(/^[a-zA-Z]{2}$/) }))
  .output(
    type({
      band24_channels: type({ '[string]': 'number.integer[]' }).describe(
        'The property key is the channel width',
      ),
      band24_enabled: 'boolean',
      band5_channels: type({ '[string]': 'number.integer[]' }).describe(
        'The property key is the channel width',
      ),
      band5_enabled: 'boolean',
      code: 'number.integer',
      dfs_ok: 'boolean',
      key: 'string',
      name: 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstApLedStatus = os
  .route({
    method: 'GET',
    path: '/api/v1/const/ap_led_status',
    tags: ['Constants'],
    summary: 'getApLedDefinition',
    description: 'Get AP LED definition',
  })
  .output(
    type(
      type(type({ code: 'string', description: 'string', key: 'string', name: 'string' })).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstApplications = os
  .route({
    method: 'GET',
    path: '/api/v1/const/applications',
    tags: ['Constants'],
    summary: 'getApplications',
    description: 'Get a list of applications that Juniper-Mist APs recognize',
    successDescription: 'Example response',
  })
  .output(
    type(
      type({
        'app_id?': 'boolean',
        'app_image_url?': 'string',
        'app_probe?': 'boolean',
        'group?': 'string',
        'key?': 'string',
        'name?': 'string',
        'signature_based?': 'boolean',
        'ssr_app_id?': 'boolean',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstCallEvents = os
  .route({
    method: 'GET',
    path: '/api/v1/const/call_events',
    tags: ['Constants'],
    summary: 'getCallEventsDefinitions',
    description: 'Get Call Event Definitions',
  })
  .output(
    type(
      type({
        'description?': 'string',
        'display?': 'string',
        'example?': type({
          'app?': 'string',
          'meeting_id?': 'string',
          'org_id?': 'string',
          'site_id?': 'string',
          'timestamp?': 'number.integer',
          'type?': 'string',
          'wcid?': 'string',
        }),
        'key?': 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstClientEvents = os
  .route({
    method: 'GET',
    path: '/api/v1/const/client_events',
    tags: ['Constants'],
    summary: 'getClientEventsDefinitions',
    description: 'Get List of available Client Events',
  })
  .output(
    type(type(type({ display: 'string', key: 'string' })).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstCountries = os
  .route({
    method: 'GET',
    path: '/api/v1/const/countries',
    tags: ['Constants'],
    summary: 'getCountryCodes',
    description: 'Get List of available Country Codes',
  })
  .output(
    type(
      type(
        type({ alpha2: 'string', certified: 'boolean', name: 'string', numeric: 'number' }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstDefaultGatewayConfig = os
  .route({
    method: 'GET',
    path: '/api/v1/const/default_gateway_config',
    tags: ['Constants'],
    summary: 'getGetawayDefaultConfig',
    description: 'Generate Default Gateway Config',
  })
  .input(type({ 'model?': type('string'), 'ha?': type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstDeviceEvents = os
  .route({
    method: 'GET',
    path: '/api/v1/const/device_events',
    tags: ['Constants'],
    summary: 'getDeviceEventsDefinitions',
    description: 'Get list of device events',
  })
  .output(
    type(
      type(
        type({
          'description?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'display?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'example?': type({}),
          key: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstDeviceModels = os
  .route({
    method: 'GET',
    path: '/api/v1/const/device_models',
    tags: ['Constants'],
    summary: 'getDeviceModels',
    description: 'Get a list of AP device models for the Mist Site',
    successDescription: 'Example response',
  })
  .output(
    type(
      type(
        type(type(ConstDeviceApSchema).or(ConstDeviceSwitchSchema)).or(ConstDeviceGatewaySchema),
      ).or(ConstDeviceUnknownSchema),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstInsightMetrics = os
  .route({
    method: 'GET',
    path: '/api/v1/const/insight_metrics',
    tags: ['Constants'],
    summary: 'getSiteAvailableInsightMetrics',
    description: 'Get Available Insight Metrics',
  })
  .output(
    type({
      '[string]': type({
        'description?': 'string',
        'example?': type(
          type(
            type(type(type(type({})).or('null')).or('number.integer | null')).or('number | null'),
          ).or('string | null'),
        ).array(),
        'intervals?': type({ '[string]': type({ 'interval?': 'number', 'max_age?': 'number' }) }),
        'report_intervals?': type({ '[string]': type({ 'interval?': 'number' }) }),
        'report_scopes?': 'string[]',
        'scopes?': 'string[]',
        'type?': 'string',
        'unit?': 'string',
      }),
    }).describe('The property key is the metric name'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstLanguages = os
  .route({
    method: 'GET',
    path: '/api/v1/const/languages',
    tags: ['Constants'],
    summary: 'getSiteLanguages',
    description: 'Get Languages',
  })
  .output(
    type(type(type({ display: 'string', display_native: 'string', key: 'string' })).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstMxedgeEvents = os
  .route({
    method: 'GET',
    path: '/api/v1/const/mxedge_events',
    tags: ['Constants'],
    summary: 'getMxEdgeEventsDefinitions',
    description: 'Get List of available MX Edge Events',
  })
  .output(
    type(
      type({
        'description?': 'string',
        'display?': 'string',
        'example?': type({}),
        'key?': 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstMxedgeModels = os
  .route({
    method: 'GET',
    path: '/api/v1/const/mxedge_models',
    tags: ['Constants'],
    summary: 'getMxEdgeModels',
    description: 'get available Mx Edge models',
  })
  .output(
    type(
      type({
        'custom_ports?': 'boolean',
        'display?': 'string',
        'model?': 'string',
        'ports?': type({
          '0?': type({ 'display?': 'string', 'speed?': 'number.integer' }),
          '1?': type({ 'display?': 'string', 'speed?': 'number.integer' }),
          '2?': type({ 'display?': 'string', 'speed?': 'number.integer' }),
          '3?': type({ 'display?': 'string', 'speed?': 'number.integer' }),
        }),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstSystemEvents = os
  .route({
    method: 'GET',
    path: '/api/v1/const/system_events',
    tags: ['Constants'],
    summary: 'getSystemEventsDefinitions',
    description: 'Get list of available system events',
    deprecated: true,
  })
  .output(
    type(type(type({ display: 'string', group: 'string', key: 'string' })).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConstTrafficTypes = os
  .route({
    method: 'GET',
    path: '/api/v1/const/traffic_types',
    tags: ['Constants'],
    summary: 'getTrafficTypes',
    description: 'Get List of identified traffic',
  })
  .output(
    type(
      type(
        type({
          dscp: 'number',
          failover_policy: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          name: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          traffic_class: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe('Get Traffic Types Constants'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InstallerOrgsOrgIdAlarmtemplates = os
  .route({
    method: 'GET',
    path: '/api/v1/installer/orgs/{org_id}/alarmtemplates',
    tags: ['Installer'],
    summary: 'getInstallerAlarmTemplates',
    description: 'Get the list of alarm templates',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type(type(type({ id: 'string.uuid', name: 'string' })).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InstallerOrgsOrgIdDeviceprofiles = os
  .route({
    method: 'GET',
    path: '/api/v1/installer/orgs/{org_id}/deviceprofiles',
    tags: ['Installer'],
    summary: 'getInstallerDeviceProfiles_WIP_',
    description: 'Get Device Profiles',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type(type(type({ id: 'string.uuid', name: 'string' })).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InstallerOrgsOrgIdDevices = os
  .route({
    method: 'GET',
    path: '/api/v1/installer/orgs/{org_id}/devices',
    tags: ['Installer'],
    summary: 'getInstallerListOfRenctlyClaimedDevices',
    description: 'Get recently claimed devices',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type(
      type(
        type({
          connected: 'boolean',
          'height?': 'number',
          'map_id?': 'string.uuid',
          'orientation?': 'number',
          'x?': 'number',
          'y?': 'number',
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1InstallerOrgsOrgIdDevices = os
  .route({
    method: 'POST',
    path: '/api/v1/installer/orgs/{org_id}/devices',
    tags: ['Installer'],
    summary: 'claimInstallerDevices',
    description: 'This mirrors `POST /api/v1/orgs/{org_id}/inventory` (see Inventory API)',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type({
      added: 'string[]',
      duplicated: 'string[]',
      error: 'string[]',
      inventory_added: type(
        type(
          type({
            mac: 'string',
            magic: 'string',
            model: 'string',
            serial: 'string',
            type: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      inventory_duplicated: type(
        type(
          type({
            mac: 'string',
            magic: 'string',
            model: 'string',
            serial: 'string',
            type: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1InstallerOrgsOrgIdDevicesDeviceMac = os
  .route({
    method: 'PUT',
    path: '/api/v1/installer/orgs/{org_id}/devices/{device_mac}',
    tags: ['Installer'],
    summary: 'provisionInstallerDevices',
    description:
      'Provision or Replace a device \n\nIf replacing_mac is in the request payload, other attributes are ignored, we attempt to replace existing device (with mac replacing_mac) with the inventory device being configured. The replacement device must be in the inventory but not assigned, and the replacing_mac device must be assigned to a site, and satisfy grace period requirements. The Device replaced will become unassigned.',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      'deviceprofile_name?': type('string'),
      'for_site?': type('boolean'),
      'height?': type('number'),
      'map_id?': type('string.uuid'),
      name: type('string'),
      'orientation?': type('number'),
      'replacing_mac?': type('string').describe('Onlif this is to replace an existing device'),
      'role?': type('string').describe('optional role for switch / gateway'),
      'site_id?': type('string.uuid'),
      'site_name?': type('string'),
      'x?': type('number'),
      'y?': type('number'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1InstallerOrgsOrgIdDevicesDeviceMac = os
  .route({
    method: 'DELETE',
    path: '/api/v1/installer/orgs/{org_id}/devices/{device_mac}',
    tags: ['Installer'],
    summary: 'unassignInstallerRecentlyClaimedDevice',
    description: 'Unassign recently claimed devices',
  })
  .input(type({ org_id: type('string.uuid'), device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1InstallerOrgsOrgIdDevicesDeviceMacLocate = os
  .route({
    method: 'POST',
    path: '/api/v1/installer/orgs/{org_id}/devices/{device_mac}/locate',
    tags: ['Installer'],
    summary: 'startInstallerLocateDevice',
    description:
      'Locate a Device by blinking it’s LED, it’s a persisted state that has to be stopped by calling Stop Locating API',
  })
  .input(type({ org_id: type('string.uuid'), device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1InstallerOrgsOrgIdDevicesDeviceMacUnlocate = os
  .route({
    method: 'POST',
    path: '/api/v1/installer/orgs/{org_id}/devices/{device_mac}/unlocate',
    tags: ['Installer'],
    summary: 'stopInstallerLocateDevice',
    description: 'Stop it',
  })
  .input(type({ org_id: type('string.uuid'), device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1InstallerOrgsOrgIdDevicesDeviceMacImageName = os
  .route({
    method: 'POST',
    path: '/api/v1/installer/orgs/{org_id}/devices/{device_mac}/{image_name}',
    tags: ['Installer'],
    summary: 'addInstallerDeviceImage',
    description: 'Add image',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      image_name: type('string'),
      device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1InstallerOrgsOrgIdDevicesDeviceMacImageName = os
  .route({
    method: 'DELETE',
    path: '/api/v1/installer/orgs/{org_id}/devices/{device_mac}/{image_name}',
    tags: ['Installer'],
    summary: 'deleteInstallerDeviceImage',
    description: 'delete image',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      image_name: type('string'),
      device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InstallerOrgsOrgIdRftemplates = os
  .route({
    method: 'GET',
    path: '/api/v1/installer/orgs/{org_id}/rftemplates',
    tags: ['Installer'],
    summary: 'getInstallerRfTemplatesNames',
    description: 'Get RF Template',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type(type(type({ id: 'string.uuid', name: 'string' })).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InstallerOrgsOrgIdSecpolicies = os
  .route({
    method: 'GET',
    path: '/api/v1/installer/orgs/{org_id}/secpolicies',
    tags: ['Installer'],
    summary: 'getInstallerSecPolicies',
    description: 'Get Secuity Policies',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type(type(type({ id: 'string.uuid', name: 'string' })).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InstallerOrgsOrgIdSitegroups = os
  .route({
    method: 'GET',
    path: '/api/v1/installer/orgs/{org_id}/sitegroups',
    tags: ['Installer'],
    summary: 'getInstallerSiteGroups',
    description: 'Get Site Groups',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type(type(type({ id: 'string.uuid', name: 'string' })).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InstallerOrgsOrgIdSites = os
  .route({
    method: 'GET',
    path: '/api/v1/installer/orgs/{org_id}/sites',
    tags: ['Installer'],
    summary: 'getInstallerSites',
    description: 'Get Sites',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type(
      type(
        type({
          address: 'string',
          country_code: 'string',
          id: 'string.uuid',
          latlng: type({ lat: 'number', lng: 'number' }),
          name: 'string',
          timezone: 'string',
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1InstallerOrgsOrgIdSitesSiteName = os
  .route({
    method: 'PUT',
    path: '/api/v1/installer/orgs/{org_id}/sites/{site_name}',
    tags: ['Installer'],
    summary: 'createOrUpdateInstallerSites',
    description:
      'Often the Installers are asked to assign Devices to Sites. The Sites can either be pre-created or created/modified by the Installer. If this is an update, the same grace period also applies.',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      site_name: type('string'),
      '?': type('string.uuid').describe('Site Template ID'),
      'address?': type('string').describe('full address of the site'),
      'alarmtemplate_id?': type('string.uuid | null').describe(
        'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
      ),
      'aptemplate_id?': type('string').describe('AP Template ID, used by APs'),
      'country_code?': type('string').describe(
        'country code for the site (for AP config generation), in two-character',
      ),
      'created_time?': type('number'),
      'gatewaytemplate_id?': type('string.uuid | null').describe(
        'Gateway Template ID, used by gateways',
      ),
      'id?': type('string.uuid'),
      'latlng?': type({
        'lat?': type('number').describe('latitude'),
        'lng?': type('number').describe('longitude'),
      }).describe('site location'),
      'modified_time?': type('number'),
      name: type('string'),
      'networktemplate_id?': type('string.uuid | null').describe(
        'Network Template ID, this takes precedence over Site Settings',
      ),
      'notes?': type('string').describe('optional, any notes about the site'),
      'rftemplate_id?': type('string.uuid | null').describe(
        'RF Template ID, this takes precedence over Site Settings',
      ),
      'secpolicy_id?': type('string.uuid | null').describe('SecPolicy ID'),
      'sitegroup_ids?': type('string.uuid[]').describe('sitegroups this site belongs to'),
      'timezone?': type('string').describe('Timezone the site is at'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InstallerOrgsOrgIdSitesSiteNameMaps = os
  .route({
    method: 'GET',
    path: '/api/v1/installer/orgs/{org_id}/sites/{site_name}/maps',
    tags: ['Installer'],
    summary: 'getInstallerMaps',
    description: 'Get Maps',
  })
  .input(type({ org_id: type('string.uuid'), site_name: type('string') }))
  .output(type(MapSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1InstallerOrgsOrgIdSitesSiteNameMapsImport = os
  .route({
    method: 'POST',
    path: '/api/v1/installer/orgs/{org_id}/sites/{site_name}/maps/import',
    tags: ['Installer'],
    summary: 'importInstallerMap',
    description:
      'Import data from files is a multipart POST which has an file, an optional json, and an optional csv, to create floorplan, assign & place ap if name or mac matches',
  })
  .input(type({ org_id: type('string.uuid'), site_name: type('string') }))
  .output(
    type({
      aps: type(
        type(
          type({
            action:
              "'placed' | 'assigned-placed' | 'named-placed' | 'assigned-named-placed' | 'ignored'",
            floorplan_id: 'string.uuid',
            'height?': 'number',
            mac: 'string',
            map_id: 'string.uuid',
            orientation: 'number',
            'reason?': 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      floorplans: type(
        type(
          type({
            action: 'string',
            id: 'string.uuid',
            map_id: 'string.uuid',
            name: 'string',
            'reason?': 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'for_site?': 'boolean',
      site_id: 'string.uuid',
      summary: type({
        num_ap_assigned: 'number.integer',
        num_inv_assigned: 'number.integer',
        num_map_assigned: 'number.integer',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapId = os
  .route({
    method: 'POST',
    path: '/api/v1/installer/orgs/{org_id}/sites/{site_name}/maps/{map_id}',
    tags: ['Installer'],
    summary: 'createInstallerMap',
    description: 'Create a MAP',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      site_name: type('string'),
      map_id: type('string.uuid'),
      'created_time?': type('number'),
      'flags?': type({}).describe('name/val pair objects for location engine to use'),
      'for_site?': type('boolean'),
      'height?': type('number').describe('when type=image, height of the image map'),
      'height_m?': type('number'),
      'id?': type('string.uuid'),
      'latlng_br?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
        'when type=google, latitude / longitude of the bottom-right corner',
      ),
      'latlng_tl?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
        'when type=google, latitude / longitude of the top-left corner',
      ),
      'locked?': type('boolean').describe('whether this map is considered locked down'),
      'modified_time?': type('number'),
      'name?': type('string').describe('The name of the map'),
      'occupancy_limit?': type('number.integer'),
      'orientation?': type('number').describe(
        'orientation of the map, 0 means up is north, 90 means up is west',
      ),
      'origin_x?': type('number').describe('the user-annotated x origin, pixels'),
      'origin_y?': type('number').describe('the user-annotated y origin, pixels'),
      'ppm?': type('number').describe('when type=image, pixels per meter'),
      'site_id?': type('string.uuid'),
      'sitesurvey_path?': type(
        type(
          type({
            'coordinate?': 'string',
            'id?': 'string.uuid',
            'name?': 'string',
            'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .describe('sitesurvey_path'),
      'thumbnail_url?': type('string').describe(
        'when type=image, the url for the thumbnail image / preview',
      ),
      'type?': type("'image' | 'google'"),
      'url?': type('string').describe('when type=image, the url'),
      'use_auto_orientation?': type('boolean').describe(
        'whether this map uses autooreintation values or ignores them',
      ),
      'use_auto_placement?': type('boolean').describe(
        'whether this map uses autoplacement values or ignores them',
      ),
      'view?': type("'roadmap' | 'satellite' | 'hybrid' | 'terrain' | null").describe(
        'when type=google',
      ),
      'wall_path?': type({
        'coordinate?': 'string',
        'name?': 'string',
        'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
      }).describe('a JSON blob for wall definition (same format as wayfinding_path)'),
      'wayfinding?': type({
        'micello?': type({
          'account_key?': 'string',
          'default_level_id?': 'number.integer',
          'map_id?': 'string.uuid',
        }),
        'snap_to_path?': 'boolean',
      }).describe('properties related to wayfinding'),
      'wayfinding_path?': type({
        'coordinate?': 'string',
        'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
      }).describe('a JSON blob for wayfinding (using Dijkstra’s algorithm)'),
      'width?': type('number').describe('when type=image, width of the image map'),
      'width_m?': type('number'),
    }),
  )
  .output(MapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapId = os
  .route({
    method: 'PUT',
    path: '/api/v1/installer/orgs/{org_id}/sites/{site_name}/maps/{map_id}',
    tags: ['Installer'],
    summary: 'updateInstallerMap',
    description: 'Update map',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      site_name: type('string'),
      map_id: type('string.uuid'),
      'created_time?': type('number'),
      'flags?': type({}).describe('name/val pair objects for location engine to use'),
      'for_site?': type('boolean'),
      'height?': type('number').describe('when type=image, height of the image map'),
      'height_m?': type('number'),
      'id?': type('string.uuid'),
      'latlng_br?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
        'when type=google, latitude / longitude of the bottom-right corner',
      ),
      'latlng_tl?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
        'when type=google, latitude / longitude of the top-left corner',
      ),
      'locked?': type('boolean').describe('whether this map is considered locked down'),
      'modified_time?': type('number'),
      'name?': type('string').describe('The name of the map'),
      'occupancy_limit?': type('number.integer'),
      'orientation?': type('number').describe(
        'orientation of the map, 0 means up is north, 90 means up is west',
      ),
      'origin_x?': type('number').describe('the user-annotated x origin, pixels'),
      'origin_y?': type('number').describe('the user-annotated y origin, pixels'),
      'ppm?': type('number').describe('when type=image, pixels per meter'),
      'site_id?': type('string.uuid'),
      'sitesurvey_path?': type(
        type(
          type({
            'coordinate?': 'string',
            'id?': 'string.uuid',
            'name?': 'string',
            'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .describe('sitesurvey_path'),
      'thumbnail_url?': type('string').describe(
        'when type=image, the url for the thumbnail image / preview',
      ),
      'type?': type("'image' | 'google'"),
      'url?': type('string').describe('when type=image, the url'),
      'use_auto_orientation?': type('boolean').describe(
        'whether this map uses autooreintation values or ignores them',
      ),
      'use_auto_placement?': type('boolean').describe(
        'whether this map uses autoplacement values or ignores them',
      ),
      'view?': type("'roadmap' | 'satellite' | 'hybrid' | 'terrain' | null").describe(
        'when type=google',
      ),
      'wall_path?': type({
        'coordinate?': 'string',
        'name?': 'string',
        'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
      }).describe('a JSON blob for wall definition (same format as wayfinding_path)'),
      'wayfinding?': type({
        'micello?': type({
          'account_key?': 'string',
          'default_level_id?': 'number.integer',
          'map_id?': 'string.uuid',
        }),
        'snap_to_path?': 'boolean',
      }).describe('properties related to wayfinding'),
      'wayfinding_path?': type({
        'coordinate?': 'string',
        'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
      }).describe('a JSON blob for wayfinding (using Dijkstra’s algorithm)'),
      'width?': type('number').describe('when type=image, width of the image map'),
      'width_m?': type('number'),
    }),
  )
  .output(MapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/installer/orgs/{org_id}/sites/{site_name}/maps/{map_id}',
    tags: ['Installer'],
    summary: 'deleteInstallerMap',
    description: 'Delete Map',
  })
  .input(
    type({ org_id: type('string.uuid'), site_name: type('string'), map_id: type('string.uuid') }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InstallerSitesSiteNameOptimize = os
  .route({
    method: 'GET',
    path: '/api/v1/installer/sites/{site_name}/optimize',
    tags: ['Installer'],
    summary: 'optimizeInstallerRrm',
    description:
      'After installation is considered complete (APs are placed on maps, all powered up), you can trigger an optimize operation where RRM will kick in (and maybe other things in the future) before it’s automatically scheduled.',
  })
  .input(type({ site_name: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1InviteVerifyToken = os
  .route({
    method: 'POST',
    path: '/api/v1/invite/verify/{token}',
    tags: ['Admin'],
    summary: 'verifyAdminInvite',
    description:
      '**Note**: another call to ```GET /api/v1/self``` is required to see the new set of privileges',
  })
  .input(type({ token: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Login = os
  .route({
    method: 'POST',
    path: '/api/v1/login',
    tags: ['Login'],
    summary: 'login',
    description: 'Log in with email/password',
    successDescription: 'Login Success',
  })
  .input(type({ email: 'string', password: 'string', 'two_factor?': 'string' }))
  .output(
    type({
      'email?': 'string',
      'two_factor_passed?': 'boolean',
      'two_factor_required?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LoginLookup = os
  .route({
    method: 'POST',
    path: '/api/v1/login/lookup',
    tags: ['Login'],
    summary: 'lookup',
    description: 'Login Lookup',
    successDescription: 'account exists',
  })
  .input(ModelObjectEmailSchema)
  .output(type({ 'sso_url?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LoginOauthProvider = os
  .route({
    method: 'GET',
    path: '/api/v1/login/oauth/{provider}',
    tags: ['Login With OAuth2'],
    summary: 'getOAuth2AuthorizationUrlForLogin',
    description: 'Obtain Authorization URL for Login',
  })
  .input(type({ provider: type('string'), 'forward?': type('string') }))
  .output(type({ authorization_url: 'string', client_id: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LoginOauthProvider = os
  .route({
    method: 'POST',
    path: '/api/v1/login/oauth/{provider}',
    tags: ['Login With OAuth2'],
    summary: 'loginOAuth2',
    description: 'Login via OAuth2',
  })
  .input(type({ provider: type('string'), code: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1LoginOauthProvider = os
  .route({
    method: 'DELETE',
    path: '/api/v1/login/oauth/{provider}',
    tags: ['Login With OAuth2'],
    summary: 'unlinkOAuth2Provider',
    description: 'Unlink OAuth2 Provider',
  })
  .input(type({ provider: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LoginTwoFactor = os
  .route({
    method: 'POST',
    path: '/api/v1/login/two_factor',
    tags: ['Login With OAuth2'],
    summary: 'twoFactor',
    description: 'Send 2FA Code',
    successDescription: 'two_factor code is correct',
  })
  .input(type({ two_factor: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Logout = os
  .route({
    method: 'POST',
    path: '/api/v1/logout',
    tags: ['Login'],
    summary: 'logout',
    description: 'Logout',
  })
  .output(
    type({ 'forward_url?': type('string').describe('if configured in SSO as custom_logout_url') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MobileVerifySecret = os
  .route({
    method: 'POST',
    path: '/api/v1/mobile/verify/{secret}',
    tags: ['Mobile'],
    summary: 'activateSdkInvite',
    description: 'Verify secret',
  })
  .input(type({ secret: type('string'), device_id: type('string.uuid') }))
  .output(type({ name: 'string', org_id: 'string.uuid', secret: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Msps = os
  .route({
    method: 'POST',
    path: '/api/v1/msps',
    tags: ['Msps'],
    summary: 'createMsp',
    description: 'Create MSP account',
  })
  .input(MspSchema)
  .output(MspSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspId = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}',
    tags: ['Msps Admins'],
    summary: 'getMspDetails',
    description: 'Get MSP Detail',
  })
  .input(type({ msp_id: type('string.uuid') }))
  .output(MspSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MspsMspId = os
  .route({
    method: 'PUT',
    path: '/api/v1/msps/{msp_id}',
    tags: ['Msps'],
    summary: 'updateMsp',
    description: 'Update MSP',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      'allow_mist?': type('boolean'),
      'created_time?': type('number.integer'),
      'id?': type('string.uuid'),
      'logo_url?': type('string').describe('For advanced tier (uMSPs) only'),
      'name?': type('string'),
      'tier?': type("'base' | 'advanced'"),
      'url?': type('string').describe('For advanced tier (uMSPs) only'),
    }),
  )
  .output(MspSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MspsMspId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/msps/{msp_id}',
    tags: ['Msps'],
    summary: 'deleteMsp',
    description:
      'Deleting MSP removes the MSP and OrgGroup under the MSP as well as all privileges associated with them. It does not remove any Org or Admins',
  })
  .input(type({ msp_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdAdmins = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/admins',
    tags: ['Msps Admins'],
    summary: 'getMspAdmins',
    description: 'Get MSP Admins',
  })
  .input(type({ msp_id: type('string.uuid') }))
  .output(
    type(type(AdminSchema).array())
      .and(type('unknown[] >= 0'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdAdminsAdminId = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/admins/{admin_id}',
    tags: ['Msps Admins'],
    summary: 'getMspAdmin',
    description: 'Get MSP Admins',
  })
  .input(type({ msp_id: type('string.uuid'), admin_id: type('string.uuid') }))
  .output(AdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MspsMspIdAdminsAdminId = os
  .route({
    method: 'PUT',
    path: '/api/v1/msps/{msp_id}/admins/{admin_id}',
    tags: ['Msps Admins'],
    summary: 'updateMspAdmin',
    description: 'Update MSP Admin',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      admin_id: type('string.uuid'),
      email: type('string.email'),
      'enable_two_factor?': type('boolean'),
      first_name: type('string').describe('for an invite, this is the original first name used'),
      'hours?': type('number.integer >= 1 & number.integer <= 168').describe(
        'how long the invite should be valid',
      ),
      last_name: type('string').describe('for an invite, this is the original last name used'),
      'oauth_google?': type('boolean'),
      'phone?': type('string').describe('phone number (numbers only, including country code)'),
      'phone2?': type('string').describe(
        'secondary phone number (numbers only, including country code)',
      ),
      'privileges?': type(type(PrivilegesSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('list of privileges the admin has on the MSP / Orgs / OrgGroups'),
      'session_expiry?': type('number.integer'),
      'tags?': type('string[]'),
      'two_factor_verified?': type('boolean').describe('two factor status'),
      'via_sso?': type('string').describe(
        'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
      ),
    }),
  )
  .output(AdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MspsMspIdAdminsAdminId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/msps/{msp_id}/admins/{admin_id}',
    tags: ['Msps Admins'],
    summary: 'revokeMspAdmin',
    description:
      'This removes all privileges this admin has against the MSP. This goes deep all the way to the sites',
  })
  .input(type({ msp_id: type('string.uuid'), admin_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MspsMspIdClaim = os
  .route({
    method: 'POST',
    path: '/api/v1/msps/{msp_id}/claim',
    tags: ['Msps Licenses'],
    summary: 'claimMspLicence',
    description: 'Claim an Order by Activation Code',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      code: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('activation code'),
    }),
  )
  .output(
    type({
      inventory_added: type(
        type(
          type({
            mac: 'string',
            magic: 'string',
            model: 'string',
            serial: 'string',
            type: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      inventory_duplicated: type(
        type(
          type({
            mac: 'string',
            magic: 'string',
            model: 'string',
            serial: 'string',
            type: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      license_added: type(
        type(
          type({
            end: 'number.integer',
            quantity: 'number.integer',
            start: 'number.integer',
            type: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      license_duplicated: type(
        type(
          type({
            end: 'number.integer',
            quantity: 'number.integer',
            start: 'number.integer',
            type: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      license_error: type(type(type({ order: 'string', reason: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdInsightsMetric = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/insights/{metric}',
    tags: ['Msps SLEs'],
    summary: 'getMspSle',
    description: 'Get MSP SLEs (all/worst Orgs ...)',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      metric: type('string'),
      'sle?': type('string'),
      'duration?': type('string'),
      'interval?': type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(
    type({
      end: 'number',
      interval: 'number',
      limit: 'number',
      results: type(type({ '[string]': 'unknown' }))
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number',
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdInventoryDeviceMac = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/inventory/{device_mac}',
    tags: ['Msps Inventory'],
    summary: 'getMspInventoryByMac',
    description: 'Get Inventoy By device MAC address',
  })
  .input(type({ msp_id: type('string.uuid'), device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
  .output(
    type({
      'for_site?': 'boolean',
      mac: 'string',
      model: 'string',
      org_id: 'string.uuid',
      serial: 'string',
      site_id: 'string.uuid',
      type: 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MspsMspIdInvites = os
  .route({
    method: 'POST',
    path: '/api/v1/msps/{msp_id}/invites',
    tags: ['Msps Invites'],
    summary: 'inviteMspAdmin',
    description:
      'Invite MSP Admin\n\n**Note**: An email will also be sent to the user with a link to https://manage.mist.com/verify/invite?token=:token',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      'admin_id?': type('string.uuid'),
      email: type('string.email'),
      'enable_two_factor?': type('boolean'),
      first_name: type('string').describe('for an invite, this is the original first name used'),
      'hours?': type('number.integer >= 1 & number.integer <= 168').describe(
        'how long the invite should be valid',
      ),
      last_name: type('string').describe('for an invite, this is the original last name used'),
      'oauth_google?': type('boolean'),
      'phone?': type('string').describe('phone number (numbers only, including country code)'),
      'phone2?': type('string').describe(
        'secondary phone number (numbers only, including country code)',
      ),
      'privileges?': type(type(PrivilegesSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('list of privileges the admin has on the MSP / Orgs / OrgGroups'),
      'session_expiry?': type('number.integer'),
      'tags?': type('string[]'),
      'two_factor_verified?': type('boolean').describe('two factor status'),
      'via_sso?': type('string').describe(
        'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
      ),
    }),
  )
  .output(AdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MspsMspIdInvitesInviteId = os
  .route({
    method: 'PUT',
    path: '/api/v1/msps/{msp_id}/invites/{invite_id}',
    tags: ['Msps Invites'],
    summary: 'updateMspAdminInvite',
    description: 'Update MSP admin invite',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      invite_id: type('string.uuid'),
      'admin_id?': type('string.uuid'),
      email: type('string.email'),
      'enable_two_factor?': type('boolean'),
      first_name: type('string').describe('for an invite, this is the original first name used'),
      'hours?': type('number.integer >= 1 & number.integer <= 168').describe(
        'how long the invite should be valid',
      ),
      last_name: type('string').describe('for an invite, this is the original last name used'),
      'oauth_google?': type('boolean'),
      'phone?': type('string').describe('phone number (numbers only, including country code)'),
      'phone2?': type('string').describe(
        'secondary phone number (numbers only, including country code)',
      ),
      'privileges?': type(type(PrivilegesSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('list of privileges the admin has on the MSP / Orgs / OrgGroups'),
      'session_expiry?': type('number.integer'),
      'tags?': type('string[]'),
      'two_factor_verified?': type('boolean').describe('two factor status'),
      'via_sso?': type('string').describe(
        'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
      ),
    }),
  )
  .output(AdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MspsMspIdInvitesInviteId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/msps/{msp_id}/invites/{invite_id}',
    tags: ['Msps Invites'],
    summary: 'uninviteMspAdmin',
    description: 'Delete admin invite',
  })
  .input(type({ msp_id: type('string.uuid'), invite_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdLicenses = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/licenses',
    tags: ['Msps Licenses'],
    summary: 'getMspLicenses',
    description: 'Get Msp Licenses',
  })
  .input(type({ msp_id: type('string.uuid') }))
  .output(LicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MspsMspIdLicenses = os
  .route({
    method: 'PUT',
    path: '/api/v1/msps/{msp_id}/licenses',
    tags: ['Msps Licenses'],
    summary: 'moveOrDeleteMspLicenseToAnotherOrg',
    description: 'Move or Delete MSP Licenses',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      'dst_org_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('required if `op`==`amend`, destination org id'),
      'notes?': type('string').describe('required if `op`== `annotate`'),
      op: type("'amend' | 'unamend' | 'delete' | 'annotate'"),
      'quantity?': type('number').describe('required if `op`==`amend`'),
      'subscription_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('required if `op`==`unamend` or `op`== `annotate`'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MspsMspIdLogo = os
  .route({
    method: 'POST',
    path: '/api/v1/msps/{msp_id}/logo',
    tags: ['Msps Logo'],
    summary: 'postMspLogo',
    description: 'Upload Logo (only for advanced msp tier)',
  })
  .input(type({ msp_id: type('string.uuid'), 'logo_url?': type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MspsMspIdLogo = os
  .route({
    method: 'DELETE',
    path: '/api/v1/msps/{msp_id}/logo',
    tags: ['Msps Logo'],
    summary: 'deleteMspLogo',
    description: 'Delete MSP Logo',
  })
  .input(type({ msp_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdLogs = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/logs',
    tags: ['Msps Logs'],
    summary: 'getMspLogs',
    description: 'Get a list of change logs for the current MSP',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      'org_id?': type('string'),
      'admin_name?': type('string'),
      'message?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(
        type(
          type({
            admin_id: type('string.uuid | null').describe('admin id'),
            admin_name: type('string | null').describe(
              'name of the admin that performs the action',
            ),
            'after?': type({}).describe('field values after the change'),
            'before?': type({}).describe('field values prior to the change'),
            'for_site?': 'boolean',
            'id?': 'string.uuid',
            message: type('string').describe('log message'),
            org_id: type('string.uuid').describe('org id'),
            site_id: type('string.uuid').describe('site id'),
            timestamp: type('number').describe('start time, in epoch'),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdLogsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/logs/count',
    tags: ['Msps Logs'],
    summary: 'countMspLogs',
    description: 'Count by Distinct Attributes of Audit Logs',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      'distinct?': type("'admin_id' | 'admin_name' | 'message' | 'org_id'"),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdOrggroups = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/orggroups',
    tags: ['Msps Org Groups'],
    summary: 'getMspOrgGroups',
    description: 'Get MSP Org Groups',
  })
  .input(type({ msp_id: type('string.uuid') }))
  .output(type(OrggroupSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MspsMspIdOrggroups = os
  .route({
    method: 'POST',
    path: '/api/v1/msps/{msp_id}/orggroups',
    tags: ['Msps Org Groups'],
    summary: 'createMspOrgGroup',
    description: 'Create MSP Org Group',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      'created_time?': type('number'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string'),
      'org_ids?': type('string.uuid[]'),
    }),
  )
  .output(OrggroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdOrggroupsOrggroupId = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/orggroups/{orggroup_id}',
    tags: ['Msps Org Groups'],
    summary: 'getMspOrgGroup',
    description: 'Get MSP Org Group Details',
  })
  .input(type({ msp_id: type('string.uuid'), orggroup_id: type('string.uuid') }))
  .output(OrggroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MspsMspIdOrggroupsOrggroupId = os
  .route({
    method: 'PUT',
    path: '/api/v1/msps/{msp_id}/orggroups/{orggroup_id}',
    tags: ['Msps Org Groups'],
    summary: 'updateMspOrgGroup',
    description: 'Update MSP Org Group',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      orggroup_id: type('string.uuid'),
      'created_time?': type('number'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string'),
      'org_ids?': type('string.uuid[]'),
    }),
  )
  .output(OrggroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MspsMspIdOrggroupsOrggroupId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/msps/{msp_id}/orggroups/{orggroup_id}',
    tags: ['Msps Org Groups'],
    summary: 'deleteMspOrgGroup',
    description: 'Delete MSP Org Group',
  })
  .input(type({ msp_id: type('string.uuid'), orggroup_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdOrgs = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/orgs',
    tags: ['Msps Orgs'],
    summary: 'getMspOrgs',
    description: 'Get MSP Orgs',
  })
  .input(type({ msp_id: type('string.uuid') }))
  .output(type(OrgSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MspsMspIdOrgs = os
  .route({
    method: 'POST',
    path: '/api/v1/msps/{msp_id}/orgs',
    tags: ['Msps Orgs'],
    summary: 'createMspOrg',
    description: 'Create an Org under MSP',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      'alarmtemplate_id?': type('string.uuid | null'),
      'allow_mist?': type('boolean'),
      'created_time?': type('number'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string'),
      'orggroup_ids?': type('string.uuid[]'),
      'session_expiry?': type('number'),
    }),
  )
  .output(OrgSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MspsMspIdOrgs = os
  .route({
    method: 'PUT',
    path: '/api/v1/msps/{msp_id}/orgs',
    tags: ['Msps Orgs'],
    summary: 'manageMspOrgs',
    description: 'Assign or Unassign Orgs to an MSP account',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      op: type("'assign' | 'unassign'"),
      org_ids: type('string[]').describe('list of org_id'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdOrgsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/orgs/search',
    tags: ['Msps Orgs'],
    summary: 'searchMspOrgs',
    description: 'Search Org in MSP',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      'name?': type('string'),
      'org_id?': type('string.uuid'),
      'sub_insufficient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'trial_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'usage_types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(
    type({
      end: 'number',
      limit: 'number.integer',
      'next?': 'string',
      results: type(
        type(
          type({
            'msp_id?': 'string.uuid',
            'name?': type('string').describe('org name'),
            'num_aps?': 'number.integer',
            'num_gateways?': 'number.integer',
            'num_sites?': 'number.integer',
            'num_switches?': 'number.integer',
            'num_unassigned_aps?': 'number.integer',
            'org_id?': type('string.uuid').describe('org id'),
            'sub_ana_entitled?': 'number.integer',
            'sub_ana_required?': 'number.integer',
            'sub_ast_entitled?': 'number.integer',
            'sub_ast_required?': 'number.integer',
            'sub_eng_entitled?': 'number.integer',
            'sub_eng_required?': 'number.integer',
            'sub_ex12_required?': 'number.integer',
            'sub_insufficient?': type('boolean').describe(
              'if this org has sufficient subscription',
            ),
            'sub_man_entitled?': 'number.integer',
            'sub_man_required?': 'number.integer',
            'sub_me_entitled?': 'number.integer',
            'sub_vna_entitled?': 'number.integer',
            'sub_vna_required?': 'number.integer',
            'timestamp?': 'number',
            'trial_enabled?': type('boolean').describe('if this org is under trial period'),
            'usage_types?': type('string[]').describe('a list of types that enabled by usage'),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdOrgsOrgId = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/orgs/{org_id}',
    tags: ['Msps Orgs'],
    summary: 'getMspOrg',
    description: 'Get MSP Org Details',
  })
  .input(type({ msp_id: type('string.uuid'), org_id: type('string.uuid') }))
  .output(OrgSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/search',
    tags: ['Msps Search'],
    summary: 'searchMspOrgGroup',
    description: 'Search in MSP Orgs',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      type: type("'orgs'"),
      'q?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      limit: 'number.integer',
      'next?': 'string',
      page: 'number.integer',
      results: type(type(type({ id: 'string.uuid', text: 'string', type: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdSsoroles = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/ssoroles',
    tags: ['Msps SSO Roles'],
    summary: 'getMspSsoRoles',
    description: 'Get MSP SSO Roles',
    successDescription: 'Example response',
  })
  .input(type({ msp_id: type('string.uuid') }))
  .output(type(SsoroleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MspsMspIdSsoroles = os
  .route({
    method: 'POST',
    path: '/api/v1/msps/{msp_id}/ssoroles',
    tags: ['Msps SSO Roles'],
    summary: 'createMspSsoRole',
    description: 'Create MSP Role',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string'),
      'org_id?': type('string.uuid'),
      privileges: type(type(PrivilegesSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'site_id?': type('string.uuid'),
    }),
  )
  .output(SsoroleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MspsMspIdSsorolesSsoroleId = os
  .route({
    method: 'PUT',
    path: '/api/v1/msps/{msp_id}/ssoroles/{ssorole_id}',
    tags: ['Msps SSO Roles'],
    summary: 'updateMspSsoRole',
    description: 'Update SSO Role',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      ssorole_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string'),
      'org_id?': type('string.uuid'),
      privileges: type(type(PrivilegesSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'site_id?': type('string.uuid'),
    }),
  )
  .output(SsoroleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MspsMspIdSsorolesSsoroleId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/msps/{msp_id}/ssoroles/{ssorole_id}',
    tags: ['Msps SSO Roles'],
    summary: 'deleteMspSsoRole',
    description: 'Delete MSP SSO Roles',
  })
  .input(type({ msp_id: type('string.uuid'), ssorole_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdSsos = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/ssos',
    tags: ['Msps SSO'],
    summary: 'getMspSso',
    description: 'Get MSP SSO Config',
  })
  .input(type({ msp_id: type('string.uuid') }))
  .output(type(SsoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MspsMspIdSsos = os
  .route({
    method: 'POST',
    path: '/api/v1/msps/{msp_id}/ssos',
    tags: ['Msps SSO'],
    summary: 'createMspSso',
    description: 'Create MSP SSO profile',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      'created_time?': type('number'),
      'custom_logout_url?': type('string').describe(
        'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
      ),
      'default_role?': type('string').describe(
        'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
      ),
      'domain?': type('string'),
      'id?': type('string.uuid'),
      'idp_cert?': type('string').describe(
        'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
      ),
      'idp_sign_algo?': type('string').describe(
        'if `idp_type`==`saml`. Signing algorithm for SAML Assertion',
      ),
      'idp_sso_url?': type('string').describe('IDP Single-Sign-On URL'),
      'idp_type?': type("'saml' | 'ldap' | 'oauth'"),
      'ignore_unmatched_roles?': type('boolean').describe(
        'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
      ),
      'issuer?': type('string').describe('if `idp_type`==`saml`. IDP issuer URL'),
      'ldap_base_dn?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_bind_dn?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_bind_password?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_certs?': type('string[]').describe('if `idp_type`==`ldap`'),
      'ldap_client_cert?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_client_key?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_group_attr?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_group_dn?': type('string').describe('if `ldap_type`==`custom`'),
      'ldap_group_filter?': type('string').describe('if `ldap_type`==`custom`'),
      'ldap_server_hosts?': type('string[]').describe('if `idp_type`==`ldap`'),
      'ldap_type?': type("'ad' | 'okta' | 'custom'").describe('if `idp_type`==`ldap`'),
      'ldap_user_filter?': type('string').describe(
        '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
      ),
      'modified_time?': type('number'),
      name: type('string').describe('name'),
      'nameid_format?': type("'email' | 'unspecified'").describe('if `idp_type`==`saml`'),
      'oauth_cc_client_id?': type('string').describe('if `oauth_type`==`okta`, Client Credentials'),
      'oauth_cc_client_secret?': type('string').describe(
        'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
      ),
      'oauth_discovery_url?': type('string').describe('if `idp_type`==`oauth`'),
      'oauth_ropc_client_id?': type('string').describe(
        'ropc = Resource Owner Password Credentials',
      ),
      'oauth_ropc_secret?': type('string').describe(
        'oauth_ropc_client_secret can be empty if oauth_type is azure',
      ),
      'oauth_tenant_id?': type('string').describe('if `oauth_type`==`okta`, oauth_tenant_id'),
      'oauth_type?': type("'azure' | 'okta'"),
      'org_id?': type('string.uuid'),
      'role_attr_extraction?': type('string').describe(
        'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
      ),
      'role_attr_from?': type('string').describe(
        ' name of the attribute in SAML Assertion to extract role from',
      ),
      'site_id?': type('string.uuid'),
      'type?': type('string'),
    }),
  )
  .output(SsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MspsMspIdSsosSsoId = os
  .route({
    method: 'PUT',
    path: '/api/v1/msps/{msp_id}/ssos/{sso_id}',
    tags: ['Msps SSO'],
    summary: 'updateMspSso',
    description: 'Update MSP SSO config',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      sso_id: type('string.uuid'),
      'created_time?': type('number'),
      'custom_logout_url?': type('string').describe(
        'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
      ),
      'default_role?': type('string').describe(
        'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
      ),
      'domain?': type('string'),
      'id?': type('string.uuid'),
      'idp_cert?': type('string').describe(
        'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
      ),
      'idp_sign_algo?': type('string').describe(
        'if `idp_type`==`saml`. Signing algorithm for SAML Assertion',
      ),
      'idp_sso_url?': type('string').describe('IDP Single-Sign-On URL'),
      'idp_type?': type("'saml' | 'ldap' | 'oauth'"),
      'ignore_unmatched_roles?': type('boolean').describe(
        'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
      ),
      'issuer?': type('string').describe('if `idp_type`==`saml`. IDP issuer URL'),
      'ldap_base_dn?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_bind_dn?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_bind_password?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_certs?': type('string[]').describe('if `idp_type`==`ldap`'),
      'ldap_client_cert?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_client_key?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_group_attr?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_group_dn?': type('string').describe('if `ldap_type`==`custom`'),
      'ldap_group_filter?': type('string').describe('if `ldap_type`==`custom`'),
      'ldap_server_hosts?': type('string[]').describe('if `idp_type`==`ldap`'),
      'ldap_type?': type("'ad' | 'okta' | 'custom'").describe('if `idp_type`==`ldap`'),
      'ldap_user_filter?': type('string').describe(
        '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
      ),
      'modified_time?': type('number'),
      name: type('string').describe('name'),
      'nameid_format?': type("'email' | 'unspecified'").describe('if `idp_type`==`saml`'),
      'oauth_cc_client_id?': type('string').describe('if `oauth_type`==`okta`, Client Credentials'),
      'oauth_cc_client_secret?': type('string').describe(
        'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
      ),
      'oauth_discovery_url?': type('string').describe('if `idp_type`==`oauth`'),
      'oauth_ropc_client_id?': type('string').describe(
        'ropc = Resource Owner Password Credentials',
      ),
      'oauth_ropc_secret?': type('string').describe(
        'oauth_ropc_client_secret can be empty if oauth_type is azure',
      ),
      'oauth_tenant_id?': type('string').describe('if `oauth_type`==`okta`, oauth_tenant_id'),
      'oauth_type?': type("'azure' | 'okta'"),
      'org_id?': type('string.uuid'),
      'role_attr_extraction?': type('string').describe(
        'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
      ),
      'role_attr_from?': type('string').describe(
        ' name of the attribute in SAML Assertion to extract role from',
      ),
      'site_id?': type('string.uuid'),
      'type?': type('string'),
    }),
  )
  .output(SsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MspsMspIdSsosSsoId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/msps/{msp_id}/ssos/{sso_id}',
    tags: ['Msps SSO'],
    summary: 'deleteMspSso',
    description: 'Delete MSP SSO Config',
  })
  .input(type({ msp_id: type('string.uuid'), sso_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdSsosSsoIdFailures = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/ssos/{sso_id}/failures',
    tags: ['Msps SSO'],
    summary: 'getMspSsoLatestFailures',
    description: 'Get MSP SSO Latest Failures',
  })
  .input(type({ msp_id: type('string.uuid'), sso_id: type('string.uuid') }))
  .output(
    type({
      results: type(
        type(type({ detail: 'string', saml_assertion_xml: 'string', timestamp: 'number' })).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdSsosSsoIdMetadata = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/ssos/{sso_id}/metadata',
    tags: ['Msps SSO'],
    summary: 'getMspSsoSamlMetadata',
    description: 'Get MSP SSO SAML Metadata',
  })
  .input(type({ msp_id: type('string.uuid'), sso_id: type('string.uuid') }))
  .output(
    type({ acs_url: 'string', entity_id: 'string', logout_url: 'string', metadata_xml: 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdSsosSsoIdMetadataXml = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/ssos/{sso_id}/metadata.xml',
    tags: ['Msps SSO'],
    summary: 'downloadMspSsoSamlMetadata',
    description:
      'Download MSP SSO SAML Metadata\n\nExample of metadata.xml:\n```xml\n<?xml version="1.0" encoding="UTF-8"?><md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://api.mist.com/api/v1/saml/5hdF5g/login" validUntil="2027-10-12T21:59:01Z" xmlns:ds="http://www.w3.org/2000/09/xmldsig#">\n    <md:SPSSODescriptor AuthnRequestsSigned="false" WantAssertionsSigned="true" protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol">\n        <md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/5hdF5g/logout" />\n        <md:NameIDFormat>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified</md:NameIDFormat>\n        <md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/5hdF5g/login" index="0" isDefault="true"/>\n        <md:AttributeConsumingService index="0">\n            <md:ServiceName xml:lang="en-US">Mist</md:ServiceName>\n            <md:RequestedAttribute Name="Role" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="true"/>\n            <md:RequestedAttribute Name="FirstName" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="false"/>\n            <md:RequestedAttribute Name="LastName" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="false"/>\n        </md:AttributeConsumingService>\n    </md:SPSSODescriptor>\n</md:EntityDescriptor>\n```',
  })
  .input(type({ msp_id: type('string.uuid'), sso_id: type('string.uuid') }))
  .output(type('File').describe('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdStatsLicenses = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/stats/licenses',
    tags: ['Msps Stats'],
    summary: 'getMspOrgLicenses',
    description: 'Get MSP Licences',
  })
  .input(type({ msp_id: type('string.uuid') }))
  .output(LicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdStatsOrgs = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/stats/orgs',
    tags: ['Msps Stats'],
    summary: 'getMspOrgStats',
    description: 'Get MSP Orgs Stats',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(StatsOrgSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdTickets = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/tickets',
    tags: ['Msps Tickets'],
    summary: 'getMspTickets',
    description: 'Get Tickets of a MSP',
  })
  .input(
    type({
      msp_id: type('string.uuid'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(type(TicketSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MspsMspIdTicketsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/msps/{msp_id}/tickets/count',
    tags: ['Msps Tickets'],
    summary: 'countMspTickets',
    description: 'Count tickets',
  })
  .input(type({ msp_id: type('string.uuid'), 'distinct?': type("'status' | 'type' | 'org_id'") }))
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Orgs = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs',
    tags: ['Orgs'],
    summary: 'createOrg',
    description:
      'Org admin can invite people to manage the org. Furthermore, he can dictate the level of security those accounts are. The check is enforced when the invited admin tries to “accept” the invitation and every time the admin tries to login',
  })
  .input(OrgSchema)
  .output(OrgSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}',
    tags: ['Orgs'],
    summary: 'getOrg',
    description: 'Get Organization information',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(OrgInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}',
    tags: ['Orgs'],
    summary: 'updateOrg',
    description: 'Update Org',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'alarmtemplate_id?': type('string.uuid | null'),
      'allow_mist?': type('boolean'),
      'created_time?': type('number'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'msp_id?': type('string.uuid | null'),
      name: type('string'),
      'orggroup_ids?': type('string.uuid[]'),
      'session_expiry?': type('number'),
    }),
  )
  .output(OrgSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}',
    tags: ['Orgs'],
    summary: 'deleteOrg',
    description: 'Delete Org',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgId128routersRegisterCmd = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/128routers/register_cmd',
    tags: ['Orgs 128T'],
    summary: 'getOrg128TRegistrationCommands',
    description: '128T devices can be managed/adopted by Mist.',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type({
      'conductor_cmd?': 'string',
      'registration_code?': 'string',
      'router_shell_cmd?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdAdmins = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/admins',
    tags: ['Orgs Admins'],
    summary: 'getOrgAdmins',
    description: 'Get a list of people who can manage the Site/Org under the Org',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type(type(AdminSchema).array())
      .and(type('unknown[] >= 0'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdAdminsAdminId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/admins/{admin_id}',
    tags: ['Orgs Admins'],
    summary: 'updateOrgAdmin',
    description: 'Invite Org Admin',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      admin_id: type('string.uuid'),
      email: type('string.email'),
      'enable_two_factor?': type('boolean'),
      first_name: type('string').describe('for an invite, this is the original first name used'),
      'hours?': type('number.integer >= 1 & number.integer <= 168').describe(
        'how long the invite should be valid',
      ),
      last_name: type('string').describe('for an invite, this is the original last name used'),
      'oauth_google?': type('boolean'),
      'phone?': type('string').describe('phone number (numbers only, including country code)'),
      'phone2?': type('string').describe(
        'secondary phone number (numbers only, including country code)',
      ),
      'privileges?': type(type(PrivilegesSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('list of privileges the admin has on the MSP / Orgs / OrgGroups'),
      'session_expiry?': type('number.integer'),
      'tags?': type('string[]'),
      'two_factor_verified?': type('boolean').describe('two factor status'),
      'via_sso?': type('string').describe(
        'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
      ),
    }),
  )
  .output(AdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdAdminsAdminId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/admins/{admin_id}',
    tags: ['Orgs Admins'],
    summary: 'revokeOrgAdmin',
    description: 'This removes all privileges this admin has against the org',
  })
  .input(type({ org_id: type('string.uuid'), admin_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdAlarmsAck = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/alarms/ack',
    tags: ['Orgs Alarms'],
    summary: 'multiAckOrgAlarms',
    description: 'Ack multiple Org Alarms',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      alarm_ids: type('string.uuid[]'),
      'note?': type('string').describe('Some text note describing the intent'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdAlarmsAckAll = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/alarms/ack_all',
    tags: ['Orgs Alarms'],
    summary: 'ackOrgAllAlarms',
    description:
      'Ack all Org Alarms\n\n**N.B.**: Batch size for multiple alarm ack and unack has to be less or or equal to 1000.',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'note?': type('string').describe('Some text note describing the intent'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdAlarmsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/alarms/count',
    tags: ['Orgs Alarms'],
    summary: 'countOrgAlarms',
    description: 'Count Org Alarms',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'distinct?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdAlarmsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/alarms/search',
    tags: ['Orgs Alarms'],
    summary: 'searchOrgAlarms',
    description: 'Search Org Alarms',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'site_id?': type('string'),
      'type?': type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(AlarmSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdAlarmsUnack = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/alarms/unack',
    tags: ['Orgs Alarms'],
    summary: 'multiUnackOrgAlarms',
    description: 'Unack multiple Org Alarms',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      alarm_ids: type('string.uuid[]'),
      'note?': type('string').describe('Some text note describing the intent'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdAlarmsUnackAll = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/alarms/unack_all',
    tags: ['Orgs Alarms'],
    summary: 'unackOrgAllArlarms',
    description:
      'Unack all Org Alarms\n\n**N.B.**: Batch size for multiple alarm ack and unack has to be less or or equal to 1000.',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'note?': type('string').describe('Some text note describing the intent'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdAlarmsAlarmIdAck = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/alarms/{alarm_id}/ack',
    tags: ['Orgs Alarms'],
    summary: 'ackOrgAlarm',
    description: 'Ack Org Alarm',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      alarm_id: type('string.uuid'),
      'note?': type('string').describe('Some text note describing the intent'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdAlarmtemplates = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/alarmtemplates',
    tags: ['Orgs Alarm Templates'],
    summary: 'getOrgAlarmTemplates',
    description: 'Get Org Alarm Templates',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(AlarmtemplateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdAlarmtemplates = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/alarmtemplates',
    tags: ['Orgs Alarm Templates'],
    summary: 'createOrgAlarmTemplate',
    description:
      'Available rules can be found in Orgs>Consts>getAlarmDefs\n\nThe delivery dict is only required if different from the template delivery settings.',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number'),
      delivery: DeliverySchema,
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'name?': type('string').describe('Some string to name the alarm template'),
      rules: type({
        '[string]': type({ 'delivery?': DeliverySchema, 'enabled?': 'boolean' }),
      }).describe(
        'Alarm Rules object to configure the individual alarm keys/types. Property key is the alarm name.',
      ),
    }),
  )
  .output(AlarmtemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdAlarmtemplatesSuppress = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/alarmtemplates/suppress',
    tags: ['Orgs Alarm Templates'],
    summary: 'suppressOrgAlarm',
    description:
      'In certain situations, for example, scheduled maintanance, you may want to suspend alarms to be triggered for a period of time.',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      applies: type({
        org_id: type('string.uuid')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'UUID of the current org (if provided, the alarms will be suppressed at org level)',
          ),
        site_ids: type('string.uuid[]').describe(
          'List of UUID of the sites within the org (if provided, the alarms will be suppressed for all the mentioned sites under the org)',
        ),
        sitegroup_ids: type('string.uuid[]').describe(
          'List of UUID of the site groups within the org (if provided, the alarms will be suppressed for all the sites under those site groups)',
        ),
      }).describe(
        'Object defines the scope (within the org e.g. whole org, and/or some site-groups, and/or some sites) for which the alarm service has to be suppressed for some `duration`',
      ),
      'duration?': type('number >= 0 & number <= 86400').describe('duration, in seconds'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/alarmtemplates/{alarmtemplate_id}',
    tags: ['Orgs Alarm Templates'],
    summary: 'getOrgAlarmTemplate',
    description: 'Get Org Alarm Template Details',
  })
  .input(type({ org_id: type('string.uuid'), alarmtemplate_id: type('string.uuid') }))
  .output(AlarmtemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/alarmtemplates/{alarmtemplate_id}',
    tags: ['Orgs Alarm Templates'],
    summary: 'updateOrgAlarmTemplate',
    description: 'Update Org Alarm Template',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      alarmtemplate_id: type('string.uuid'),
      'created_time?': type('number'),
      delivery: DeliverySchema,
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'name?': type('string').describe('Some string to name the alarm template'),
      rules: type({
        '[string]': type({ 'delivery?': DeliverySchema, 'enabled?': 'boolean' }),
      }).describe(
        'Alarm Rules object to configure the individual alarm keys/types. Property key is the alarm name.',
      ),
    }),
  )
  .output(AlarmtemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/alarmtemplates/{alarmtemplate_id}',
    tags: ['Orgs Alarm Templates'],
    summary: 'deleteOrgAlarmTemplate',
    description: 'Delete Org Alarm Template',
  })
  .input(type({ org_id: type('string.uuid'), alarmtemplate_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdApitokens = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/apitokens',
    tags: ['Orgs API Tokens'],
    summary: 'getOrgApiTokens',
    description: 'get organization api tokens',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(ApitokenSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdApitokens = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/apitokens',
    tags: ['Orgs API Tokens'],
    summary: 'createOrgApiToken',
    description:
      'Create Org API Token\nNote that the token key is only available during creation time.',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      privileges: type(
        type(
          type({
            role: "'admin' | 'write' | 'read'",
            scope: "'site' | 'org' | 'sitegroup'",
            site_id: type('string.uuid').describe('if `scope`==`site`'),
            'sitegroup_id?': type('string.uuid').describe('if `scope`==`sitegroup`'),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('list of privileges the token has on the orgs/sites'),
    }),
  )
  .output(ApitokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdApitokensApitokenId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/apitokens/{apitoken_id}',
    tags: ['Orgs API Tokens'],
    summary: 'getOrgApiToken',
    description: 'Get Org API Token',
  })
  .input(type({ org_id: type('string.uuid'), apitoken_id: type('string.uuid') }))
  .output(ApitokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdApitokensApitokenId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/apitokens/{apitoken_id}',
    tags: ['Orgs API Tokens'],
    summary: 'updateOrgApiToken',
    description: 'Update Org API Token',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      apitoken_id: type('string.uuid'),
      'created_by?': type('string | null').describe(
        'for Org token only. email of the token creator / null if creator is deleted',
      ),
      'created_time?': type('number.integer'),
      'id?': type('string.uuid'),
      'key?': type('string'),
      'last_used?': type('number.integer | null'),
      'name?': type('string').describe('name of the token'),
      'privileges?': type(type(PrivilegesSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('list of privileges the token has on the orgs/sites'),
    }),
  )
  .output(ApitokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdApitokensApitokenId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/apitokens/{apitoken_id}',
    tags: ['Orgs API Tokens'],
    summary: 'deleteOrgApiToken',
    description: 'Delete Org API Token',
  })
  .input(type({ org_id: type('string.uuid'), apitoken_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdAptemplates = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/aptemplates',
    tags: ['Orgs AP Templates'],
    summary: 'getOrgAptemplates',
    description: 'Get AP Templates',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(AptemplateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdAptemplates = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/aptemplates',
    tags: ['Orgs AP Templates'],
    summary: 'createOrgAptemplate',
    description: 'Create Org AP Template',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      ap_matching: type({
        'enabled?': 'boolean',
        'rules?': type(
          type(
            type({
              'match_model?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'name?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
                'The property key is the interface(s) name (e.g. "eth1,eth2")',
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'site_id?': type('string.uuid'),
      'wifi?': type({
        'cisco_enabled?': 'boolean',
        'disable_11k?': 'boolean',
        'disable_radios_when_power_constrained?': 'boolean',
        'enable_arp_spoof?': 'boolean',
        'enable_shared_radio_scanning?': 'boolean',
        'enabled?': 'boolean',
        'locate_connected?': 'boolean',
        'locate_unconnected?': 'boolean',
        'mesh_allow_dfs?': 'boolean',
        'mesh_enable_crm?': 'boolean',
        'mesh_enabled?': 'boolean',
        'proxy_arp?': 'boolean',
      }),
    }),
  )
  .output(AptemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdAptemplatesAptemplateId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/aptemplates/{aptemplate_id}',
    tags: ['Orgs AP Templates'],
    summary: 'getOrgAptemplate',
    description: 'Get AP Template',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid'), aptemplate_id: type('string.uuid') }))
  .output(AptemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdAptemplatesAptemplateId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/aptemplates/{aptemplate_id}',
    tags: ['Orgs AP Templates'],
    summary: 'updateOrgAptemplate',
    description: 'Update AP Template',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      aptemplate_id: type('string.uuid'),
      ap_matching: type({
        'enabled?': 'boolean',
        'rules?': type(
          type(
            type({
              'match_model?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'name?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
                'The property key is the interface(s) name (e.g. "eth1,eth2")',
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'site_id?': type('string.uuid'),
      'wifi?': type({
        'cisco_enabled?': 'boolean',
        'disable_11k?': 'boolean',
        'disable_radios_when_power_constrained?': 'boolean',
        'enable_arp_spoof?': 'boolean',
        'enable_shared_radio_scanning?': 'boolean',
        'enabled?': 'boolean',
        'locate_connected?': 'boolean',
        'locate_unconnected?': 'boolean',
        'mesh_allow_dfs?': 'boolean',
        'mesh_enable_crm?': 'boolean',
        'mesh_enabled?': 'boolean',
        'proxy_arp?': 'boolean',
      }),
    }),
  )
  .output(AptemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdAptemplatesAptemplateId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/aptemplates/{aptemplate_id}',
    tags: ['Orgs AP Templates'],
    summary: 'deleteOrgAptemplate',
    description: 'Delete existing AP Template',
  })
  .input(type({ org_id: type('string.uuid'), aptemplate_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdAssetfilters = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/assetfilters',
    tags: ['Orgs Asset Filters'],
    summary: 'getOrgAssetFilters',
    description:
      'Get the list of all BLE asset filters for the given site. Each asset filter in the list operates independently. For a filter object to match an asset, all of the filter properties must match (logical ‘AND’ of each filter property). For example, the “Visitor Tags” filter below will match an asset when both the “ibeacon\\_uuid” and “ibeacon_major” properties match the asset. All non-matching assets are ignored.',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(AssetFilterSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdAssetfilters = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/assetfilters',
    tags: ['Orgs Asset Filters'],
    summary: 'createOrgAssetFilters',
    description:
      'Create Asset Filter\n\nCreates a single BLE asset filter for the given site. Any subset of filter properties can be included in the filter. A matching asset must meet the conditions of all given filter properties (logical ‘AND’).',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'ap_mac?': type('string'),
      'beam?': type('number.integer'),
      'created_time?': type('number'),
      'disasbled?': type('boolean').describe('whether the asset filter is disabled'),
      'eddystone_uid_namespace?': type('string').describe(
        'eddystone uid namespace used to filter assets',
      ),
      'eddystone_url?': type('string').describe('eddystone url used to filter assets'),
      'for_site?': type('boolean'),
      'ibeacon_major?': type('number.integer').describe(
        'ibeacon major value used to filter assets',
      ),
      'ibeacon_uuid?': type('string.uuid').describe('ibeacon uuid used to filter assets'),
      'id?': type('string.uuid'),
      'mfg_company_id?': type('number.integer').describe(
        'ble manufacturing-specific company-id used to filter assets',
      ),
      'modified_time?': type('number'),
      name: type('string'),
      'rssi?': type('number.integer'),
      'service_uuid?': type('string.uuid').describe('ble service data uuid used to filter assets'),
      'site_id?': type('string.uuid'),
    }),
  )
  .output(AssetFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdAssetfiltersAssetfilterId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/assetfilters/{assetfilter_id}',
    tags: ['Orgs Asset Filters'],
    summary: 'getOrgAssetFilter',
    description: 'Get Org Asset Filter Details',
  })
  .input(type({ org_id: type('string.uuid'), assetfilter_id: type('string.uuid') }))
  .output(AssetFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdAssetfiltersAssetfilterId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/assetfilters/{assetfilter_id}',
    tags: ['Orgs Asset Filters'],
    summary: 'updateOrgAssetFilters',
    description: 'Updates an existing BLE asset filter for the given site.',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      assetfilter_id: type('string.uuid'),
      'ap_mac?': type('string'),
      'beam?': type('number.integer'),
      'created_time?': type('number'),
      'disasbled?': type('boolean').describe('whether the asset filter is disabled'),
      'eddystone_uid_namespace?': type('string').describe(
        'eddystone uid namespace used to filter assets',
      ),
      'eddystone_url?': type('string').describe('eddystone url used to filter assets'),
      'for_site?': type('boolean'),
      'ibeacon_major?': type('number.integer').describe(
        'ibeacon major value used to filter assets',
      ),
      'ibeacon_uuid?': type('string.uuid').describe('ibeacon uuid used to filter assets'),
      'id?': type('string.uuid'),
      'mfg_company_id?': type('number.integer').describe(
        'ble manufacturing-specific company-id used to filter assets',
      ),
      'modified_time?': type('number'),
      name: type('string'),
      'rssi?': type('number.integer'),
      'service_uuid?': type('string.uuid').describe('ble service data uuid used to filter assets'),
      'site_id?': type('string.uuid'),
    }),
  )
  .output(AssetFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdAssetfiltersAssetfilterId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/assetfilters/{assetfilter_id}',
    tags: ['Orgs Asset Filters'],
    summary: 'deleteOrgAssetFilter',
    description: 'Deletes an existing BLE asset filter for the given site.',
  })
  .input(type({ org_id: type('string.uuid'), assetfilter_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdAssets = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/assets',
    tags: ['Orgs Assets'],
    summary: 'getOrgAssets',
    description: 'Get Org Assets',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(AssetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdAssets = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/assets',
    tags: ['Orgs Assets'],
    summary: 'createOrgAsset',
    description: 'Create Org Asset',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      mac: type('string').describe('bluetooth MAC'),
      'map_id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string').describe('name / label of the device'),
      'site_id?': type('string.uuid'),
      'tag_id?': type('string.uuid'),
    }),
  )
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdAssetsImport = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/assets/import',
    tags: ['Orgs Assets'],
    summary: 'importOrgAssets',
    description:
      'Impert Org Assets. \n\nIt can be done via a CSV file or a JSON payload.\n\n#### CSV File Format\n```csv\nname,mac\n"asset_name",5c5b53010101\n``` ',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdAssetsAssetId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/assets/{asset_id}',
    tags: ['Orgs Assets'],
    summary: 'getOrgAsset',
    description: 'Get Org Asset Details',
  })
  .input(type({ org_id: type('string.uuid'), asset_id: type('string.uuid') }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdAssetsAssetId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/assets/{asset_id}',
    tags: ['Orgs Assets'],
    summary: 'updateOrgAsset',
    description: 'Update Org Asset',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      asset_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      mac: type('string').describe('bluetooth MAC'),
      'map_id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string').describe('name / label of the device'),
      'site_id?': type('string.uuid'),
      'tag_id?': type('string.uuid'),
    }),
  )
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdAssetsAssetId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/assets/{asset_id}',
    tags: ['Orgs Assets'],
    summary: 'deleteOrgAsset',
    description: 'Delete Org Asset',
  })
  .input(type({ org_id: type('string.uuid'), asset_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdCallEventsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/call/events/count',
    tags: ['Orgs Calls'],
    summary: 'countOrgCallEvents',
    description: 'Count Org Call Events',
  })
  .input(type({ org_id: type('string.uuid'), 'distinct?': type("'type' | 'app'") }))
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdCallEventsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/call/events/search',
    tags: ['Orgs Calls'],
    summary: 'searchOrgCallEvents',
    description: 'Search Org Call Events',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'type?': type('string'),
      'ap?': type('string'),
      'mac?': type('string'),
      'app?': type('string'),
    }),
  )
  .output(
    type({
      'end?': 'number.integer',
      'limit?': 'number.integer',
      'results?': type(EventCallSchema).array(),
      'start?': 'number.integer',
      'total?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdCert = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/cert',
    tags: ['Orgs Cert'],
    summary: 'getOrgCertificates',
    description: 'Get Org Certificates',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type({ cert: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdCertRegenerate = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/cert/regenerate',
    tags: ['Orgs Cert'],
    summary: 'clearOrgCertificates',
    description: 'Clear Org Certificates',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type({ cert: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdClaim = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/claim',
    tags: ['Orgs Claim'],
    summary: 'claimOrgLicense',
    description: 'Claim Org licenses / activation codes',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      code: type('string').describe('activation code'),
      type: type("'all' | 'license' | 'inventory'").describe('what to claim'),
    }),
  )
  .output(
    type({
      inventory_added: type(
        type(
          type({
            mac: 'string',
            magic: 'string',
            model: 'string',
            serial: 'string',
            type: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      inventory_duplicated: type(
        type(
          type({
            mac: 'string',
            magic: 'string',
            model: 'string',
            serial: 'string',
            type: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      license_added: type(
        type(
          type({
            end: 'number.integer',
            quantity: 'number.integer',
            start: 'number.integer',
            type: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      license_duplicated: type(
        type(
          type({
            end: 'number.integer',
            quantity: 'number.integer',
            start: 'number.integer',
            type: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      license_error: type(type(type({ order: 'string', reason: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdClientsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/clients/count',
    tags: ['Orgs Clients'],
    summary: 'countOrgClientsWireless',
    description: 'Count Org Wireless Clients',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'distinct?': type(
        "'mac' | 'hostname' | 'device' | 'os' | 'model' | 'ap' | 'vlan' | 'ssid' | 'ip'",
      ),
      'mac?': type('string'),
      'hostname?': type('string'),
      'device?': type('string'),
      'os?': type('string'),
      'model?': type('string'),
      'ap?': type('string'),
      'vlan?': type('string'),
      'ssid?': type('string'),
      'ip address?': type('string.ip.v4'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdClientsEventsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/clients/events/search',
    tags: ['Orgs Clients'],
    summary: 'searchOrgClientsEvents',
    description: 'Get Org Clients Events',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'type?': type('string'),
      'reason_code?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ssid?': type('string'),
      'ap?': type('string'),
      'proto?': type("'b' | 'g' | 'n' | 'ac' | 'ax' | 'a'"),
      'band?': type("'24' | '5'"),
      'wlan_id?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(EventsClientSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdClientsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/clients/search',
    tags: ['Orgs Clients'],
    summary: 'searchOrgClientsWireless',
    description: 'Search Org Wireless Clients',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'site_id?': type('string'),
      'mac?': type('string'),
      'ip address?': type('string.ip.v4'),
      'hostname?': type('string'),
      'device?': type('string'),
      'os?': type('string'),
      'model?': type('string'),
      'ap?': type('string'),
      'psk_id?': type('string.uuid'),
      'psk_name?': type('string'),
      'vlan?': type('string'),
      'ssid?': type('string'),
      'text?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(EventsClientSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdClientsSessionsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/clients/sessions/count',
    tags: ['Orgs Clients'],
    summary: 'getMxEdgeModels',
    description: 'Count Org Wireless Clients Sessions',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      distinct: type("'ssid' | 'ap' | 'ip' | 'vlan' | 'hostname' | 'os' | 'model' | 'device'"),
      'ap?': type('string'),
      'band?': type("'24' | '5'"),
      'client_family?': type('string'),
      'client_manufacture?': type('string'),
      'client_model?': type('string'),
      'client_os?': type('string'),
      'ssid?': type('string'),
      'wlan_id?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdClientsSessionsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/clients/sessions/search',
    tags: ['Orgs Clients'],
    summary: 'searchOrgClientWirelessSessions',
    description: 'Search Org Wireless Clients Sessions',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'ap?': type('string'),
      'band?': type("'24' | '5'"),
      'client_family?': type('string'),
      'client_manufacture?': type('string'),
      'client_model?': type('string'),
      'client_username?': type('string'),
      'client_os?': type('string'),
      'ssid?': type('string'),
      'wlan_id?': type('string'),
      'psk_id?': type('string.uuid'),
      'psk_name?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number',
      limit: 'number.integer',
      'next?': 'string',
      results: type(
        type(
          type({
            ap: 'string',
            band: 'string',
            client_manufacture: 'string | null',
            connect: 'number.integer',
            disconnect: 'number.integer',
            duration: 'number',
            'for_site?': 'boolean',
            mac: 'string',
            org_id: 'string.uuid',
            site_id: 'string.uuid',
            ssid: 'string',
            'tags?': 'string[]',
            timestamp: 'number',
            wlan_id: 'string.uuid',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdClone = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/clone',
    tags: ['Orgs'],
    summary: 'cloneOrg',
    description:
      'Create an Org by cloning from another one. Org Settings, Templates, Wxlan Tags, Wxlan Tunnels, Wxlan Rules, Org Wlans will be copied. Sites and Site Groups will not be copied, and therefore, the copied template will not be applied to any site/sitegroups.',
  })
  .input(type({ org_id: type('string.uuid'), 'name?': type('string') }))
  .output(OrgSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdCrl = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/crl',
    tags: ['Orgs CRL'],
    summary: 'getOrgCrlFile',
    description: 'Get Org CRL File',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type('File').describe('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdCrlTruncate = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/crl/truncate',
    tags: ['Orgs Cert'],
    summary: 'truncateOrgCrlFile',
    description:
      'By default, all certs used by recently unclaimed devices within 9 month will be included in CRL. If the list grows too big, you can truncate it',
  })
  .input(type({ org_id: type('string'), 'days?': type('number.integer') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdDeviceprofiles = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/deviceprofiles',
    tags: ['Orgs Device Profiles'],
    summary: 'getOrgDeviceProfiles',
    description: 'Get Org Device Profiles',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'type?': type("'ap' | 'switch' | 'gateway'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(type(DeviceprofileSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdDeviceprofiles = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/deviceprofiles',
    tags: ['Orgs Device Profiles'],
    summary: 'createOrgDeviceProfiles',
    description: 'Create Device Profile',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'aeroscout?': ApAeroscoutSchema,
      'ble_config?': ApBleSchema,
      'created_time?': type('number'),
      'disable_eth1?': type('boolean').describe('whether to disable eth1 port'),
      'disable_eth2?': type('boolean').describe('whether to disable eth2 port'),
      'disable_eth3?': type('boolean').describe('whether to disable eth3 port'),
      'disable_module?': type('boolean').describe('whether to disable module port'),
      'for_site?': type('boolean'),
      'height?': type('number | null').describe('Device Only. Height, in meters, optional'),
      'id?': type('string.uuid'),
      'iot_config?': ApIotSchema,
      'ip_config?': ApIpSchema,
      'led?': ApLedSchema,
      'map_id?': type('string.uuid | null').describe(
        'Device Only.. Map where the device belongs to',
      ),
      'mesh?': ApMeshSchema,
      'modified_time?': type('number'),
      'name?': type('string | null'),
      'notes?': type('string | null').describe('Device Only. Any notes about this AP'),
      'ntp_servers?': type('string[]'),
      'orientation?': type('number >= 0 & number <= 359').describe(
        'Device Only. Orientation, 0-359, in degrees, up is 0, right is 90.',
      ),
      'orientation_overwrite?': type('boolean').describe(
        'whether the user overwrite the orientation',
      ),
      'poe_passthrough?': type('boolean').describe(
        'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
      ),
      'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
        'The property key is the interface(s) name (e.g. "eth1,eth2")',
      ),
      'pwr_config?': type({
        'base?': type('number').describe(
          'additional power to request during negotiating with PSE over PoE, in mW',
        ),
      }).describe('power related configs'),
      'radio_config?': ApRadioSchema,
      'site_id?': type('string.uuid'),
      'switch_config?': ApSwitchSchema,
      'type?': type("'ap' | 'switch' | 'gateway'"),
      'usb_config?': ApUsbSchema,
      'vars?': type({}).describe(
        'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
      ),
      'x?': type('number | null').describe('Device Only. x in pixel'),
      'y?': type('number | null').describe('Device Only. y in pixel'),
    }),
  )
  .output(DeviceprofileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdDeviceprofilesDeviceprofileId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/deviceprofiles/{deviceprofile_id}',
    tags: ['Orgs Device Profiles'],
    summary: 'getOrgDeviceProfile',
    description: 'Get Org device Profile Details',
  })
  .input(type({ org_id: type('string.uuid'), deviceprofile_id: type('string.uuid') }))
  .output(DeviceprofileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdDeviceprofilesDeviceprofileId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/deviceprofiles/{deviceprofile_id}',
    tags: ['Orgs Device Profiles'],
    summary: 'updateOrgDeviceProfiles',
    description: 'Update Org Device Profile',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      deviceprofile_id: type('string.uuid'),
      'aeroscout?': ApAeroscoutSchema,
      'ble_config?': ApBleSchema,
      'created_time?': type('number'),
      'disable_eth1?': type('boolean').describe('whether to disable eth1 port'),
      'disable_eth2?': type('boolean').describe('whether to disable eth2 port'),
      'disable_eth3?': type('boolean').describe('whether to disable eth3 port'),
      'disable_module?': type('boolean').describe('whether to disable module port'),
      'for_site?': type('boolean'),
      'height?': type('number | null').describe('Device Only. Height, in meters, optional'),
      'id?': type('string.uuid'),
      'iot_config?': ApIotSchema,
      'ip_config?': ApIpSchema,
      'led?': ApLedSchema,
      'map_id?': type('string.uuid | null').describe(
        'Device Only.. Map where the device belongs to',
      ),
      'mesh?': ApMeshSchema,
      'modified_time?': type('number'),
      'name?': type('string | null'),
      'notes?': type('string | null').describe('Device Only. Any notes about this AP'),
      'ntp_servers?': type('string[]'),
      'orientation?': type('number >= 0 & number <= 359').describe(
        'Device Only. Orientation, 0-359, in degrees, up is 0, right is 90.',
      ),
      'orientation_overwrite?': type('boolean').describe(
        'whether the user overwrite the orientation',
      ),
      'poe_passthrough?': type('boolean').describe(
        'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
      ),
      'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
        'The property key is the interface(s) name (e.g. "eth1,eth2")',
      ),
      'pwr_config?': type({
        'base?': type('number').describe(
          'additional power to request during negotiating with PSE over PoE, in mW',
        ),
      }).describe('power related configs'),
      'radio_config?': ApRadioSchema,
      'site_id?': type('string.uuid'),
      'switch_config?': ApSwitchSchema,
      'type?': type("'ap' | 'switch' | 'gateway'"),
      'usb_config?': ApUsbSchema,
      'vars?': type({}).describe(
        'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
      ),
      'x?': type('number | null').describe('Device Only. x in pixel'),
      'y?': type('number | null').describe('Device Only. y in pixel'),
    }),
  )
  .output(DeviceprofileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdDeviceprofilesDeviceprofileId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/deviceprofiles/{deviceprofile_id}',
    tags: ['Orgs Device Profiles'],
    summary: 'deleteOrgDeviceProfile',
    description: 'Delete Org Device Profile',
  })
  .input(type({ org_id: type('string.uuid'), deviceprofile_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdAssign = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/deviceprofiles/{deviceprofile_id}/assign',
    tags: ['Orgs Device Profiles'],
    summary: 'assignOrgDeviceProfileToDevices',
    description: 'Assign Org Device Profile to Devices',
    successDescription: 'OK - list only devices that has deviceprofile_id changed',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      deviceprofile_id: type('string.uuid'),
      macs: type('string[]'),
    }),
  )
  .output(type({ success: 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdUnassign = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/deviceprofiles/{deviceprofile_id}/unassign',
    tags: ['Orgs Device Profiles'],
    summary: 'unassignOrgDeviceProfilesFromDevices',
    description: 'Unassign Org Device Profile from Devices',
    successDescription: 'OK - list only devices that has deviceprofile_id changed',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      deviceprofile_id: type('string.uuid'),
      macs: type('string[]'),
    }),
  )
  .output(type({ success: 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdDevices = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/devices',
    tags: ['Orgs Devices'],
    summary: 'getOrgDevices',
    description: 'Get Org Devices',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type({
      results: type(type(type({ mac: 'string', name: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdDevicesCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/devices/count',
    tags: ['Orgs Devices'],
    summary: 'countOrgDevices',
    description: 'Count Org Devices',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      distinct: type(
        "'hostname' | 'site_id' | 'model' | 'mac' | 'version' | 'ip' | 'mxtunnel_status' | 'mxedge_id' | 'lldp_system_name' | 'lldp_system_desc' | 'lldp_port_id' | 'lldp_mgmt_addr'",
      ),
      'hostname?': type('string'),
      'site_id?': type('string'),
      'model?': type('string'),
      'mac?': type('string'),
      'version?': type('string'),
      'ip address?': type('string.ip.v4'),
      'mxtunnel_status?': type("'up' | 'down'"),
      'mxedge_id?': type('string'),
      'lldp_system_name?': type('string'),
      'lldp_system_desc?': type('string'),
      'lldp_port_id?': type('string'),
      'lldp_mgmt_addr?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdDevicesEventsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/devices/events/count',
    tags: ['Orgs Devices'],
    summary: 'countOrgDevicesEvents',
    description: 'Count Org Devices Events',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      distinct: type(
        "'org_id' | 'site_id' | 'ap' | 'apfw' | 'model' | 'text' | 'timestamp' | 'type'",
      ),
      'site_id?': type('string'),
      'ap?': type('string'),
      'apfw?': type('string'),
      'model?': type('string'),
      'text?': type('string'),
      'timestamp?': type('string'),
      'type?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdDevicesEventsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/devices/events/search',
    tags: ['Orgs Devices'],
    summary: 'searchOrgDevicesEvents',
    description: 'Search Org Devices Events',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'mac?': type('string'),
      'model?': type('string'),
      'text?': type('string'),
      'timestamp?': type('string'),
      'type?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(EventsDeviceApSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdDevicesLastConfigCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/devices/last_config/count',
    tags: ['Orgs Devices'],
    summary: 'countOrgDeviceLastConfigs',
    description:
      'Counts the number of entries in device config history for distinct field with given filters',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'device_type?': type("'ap' | 'switch' | 'gateway'"),
      'distinct?': type("'mac' | 'version' | 'name' | 'site_id'"),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdDevicesLastConfigSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/devices/last_config/search',
    tags: ['Orgs Devices'],
    summary: 'searchOrgDeviceLastConfigs',
    description: 'Search Device Last Configs',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'device_type?': type("'ap' | 'switch' | 'gateway'"),
      'mac?': type('string'),
      'name?': type('string'),
      'version?': type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(
        type(
          type({
            channel_24: 'number.integer',
            channel_5: 'number.integer',
            'radio_macs?': 'string[]',
            'radios?': type(type(type({ band: 'string', channel: 'number.integer' })).array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            secpolicy_violated: 'boolean',
            'ssids?': 'string[]',
            'ssids_24?': 'string[]',
            'ssids_5?': 'string[]',
            timestamp: 'number',
            version: 'string',
            'wlans?': type(
              type(
                type({
                  auth: 'string',
                  'bands?': 'string[]',
                  id: 'string.uuid',
                  ssid: 'string',
                  'vlan_ids?': 'string[]',
                }),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdDevicesRadioMacs = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/devices/radio_macs',
    tags: ['Orgs Devices'],
    summary: 'getOrgApsMacs',
    description: 'Get Org AP Device Mac and Radio MACs',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type(
      type(
        type({
          mac: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          radio_macs: type(type({})).array(),
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdDevicesSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/devices/search',
    tags: ['Orgs Devices'],
    summary: 'searchOrgDevices',
    description: 'Search Org Devices',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'hostname?': type('string'),
      'site_id?': type('string'),
      'model?': type('string'),
      'mac?': type('string'),
      'version?': type('string'),
      'power_constrained?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ip address?': type('string.ip.v4'),
      'mxtunnel_status?': type("'up' | 'down'"),
      'mxedge_id?': type('string'),
      'lldp_system_name?': type('string'),
      'lldp_system_desc?': type('string'),
      'lldp_port_id?': type('string'),
      'lldp_mgmt_addr?': type('string'),
      'band_24_bandwith?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'band_5_bandwith?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'band_6_bandwith?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'band_24_channel?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'band_5_channel?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'band_6_channel?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'eth0_port_speed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(type(DeviceSearchApSchema).or(DeviceSearchSwitchGatewaySchema)).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdDevicesUpgrade = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/devices/upgrade',
    tags: ['Orgs Devices'],
    summary: 'getOrgMultiSitesDevicesUpgrades',
    description: 'get Site multi devces upgrades',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type(
      type(
        type({
          id: type('string.uuid')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('unique id for the org upgrade'),
          upgrades: type(
            type(
              type({
                site_id: type('string.uuid')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .describe('id of the site upgrade'),
                upgrade_id: type('string.uuid')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .describe('site the upgrade belongs to'),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe('site upgrades part of this upgrade'),
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdDevicesUpgrade = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/devices/upgrade',
    tags: ['Orgs Devices'],
    summary: 'upgradeOrgMultiSitesDevices',
    description: 'Upgrade Multiple Sites',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'canary_phases?': type('number.integer[]').describe(
        'phases for canary deployment. Each phase represents percentage of AP’s that need to be upgraded. default is [1, 10, 50, 100]',
      ),
      'device_ids?': type('string[]'),
      'enable_p2p?': type('boolean').describe('whether to allow local AP-to-AP FW upgrade'),
      'force?': type('boolean').describe(
        'true will force upgrade when requested version is same as running version',
      ),
      'max_failure_percentage?': type('number >= 0 & number <= 100').describe(
        'percentage of failures allowed across the entire upgrade(not applicable for `big_bang`)',
      ),
      'max_failures?': type('number.integer[]').describe(
        'number of failures allowed within each phase(applicable for `canary` or `rrm`). Will be used if provided, else max_failure_percentage will be used',
      ),
      'models?': type('string[]'),
      'p2p_cluster_size?': type('number.integer >= 0'),
      'p2p_parallelism?': type('number.integer').describe(
        'number of parallel p2p download batches to creat',
      ),
      'reboot?': type('boolean').describe(
        'Reboot device immediately after upgrade is completed (Available on Junos OS devices)',
      ),
      'reboot_at?': type('number').describe(
        'reboot start time in epoch seconds, default is `start_time`',
      ),
      'rrm_first_batch_percentage?': type('number.integer').describe(
        'percentage of AP’s that need to be present in the first rrm batch',
      ),
      'rrm_max_batch_percentage?': type('number.integer').describe(
        'max percentage of AP’s that need to be present in each rrm batch',
      ),
      'rrm_mesh_upgrade?': type('string').describe(
        'sequential or parallel (default parallel). Whether to upgrade mesh AP’s parallelly or sequentially at the end of the upgrade',
      ),
      'rrm_node_order?': type("'fringe_to_center' | 'center_to_fringe'").describe(
        'Used in rrm to determine whether to start upgrade from fringe or center AP’s',
      ),
      'rrm_slow_ramp?': type('boolean').describe('true will make rrm batch sizes slowly ramp up'),
      'snapshot?': type('boolean').describe(
        'Perform recovery snapshot after device is rebooted (Available on Junos OS devices)',
      ),
      'start_time?': type('number').describe('upgrade start time in epoch seconds, default is now'),
      'strategy?': type("'big_bang' | 'canary' | 'serial' | 'rrm'").describe(
        '`big_bang` (upgrade all at once), `serial` (one at a time), `canary` or `rrm`',
      ),
      'version?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(type({ 'id?': 'string.uuid' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdDevicesUpgradeUpgradeId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/devices/upgrade/{upgrade_id}',
    tags: ['Orgs Devices'],
    summary: 'getOrgMultiSitesUpgrade',
    description: 'Get Multi Site Upgrade',
  })
  .input(type({ org_id: type('string.uuid'), upgrade_id: type('string.uuid') }))
  .output(OrgDeviceUpgradeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdEvpnTopologies = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/evpn_topologies',
    tags: ['Orgs Devices EVPN'],
    summary: 'getOrgEvpnTopologies',
    description: 'Get the existing EVPN topology',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(JunosEvpnTopologySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdEvpnTopologies = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/evpn_topologies',
    tags: ['Orgs Devices EVPN'],
    summary: 'createOrgEvpnTopology',
    description:
      'While all the `evpn_id` / `downlink_ips` can be specifidd by hand, the easiest way is to call the `build_vpn_topology` API, allowing you to examine the diff, and update it yourself. You can also simply call it with `overwrite=true` which will apply the updates for you.\n\n**Notes:**\n1. You can use `core` / `distribution` / `access` to create a CLOS topology\n2. You can also use `core` / `distribution` to form a 2-tier EVPN topology where ESI-Lag is configured distribution to connect to access switches\n3. In a small/medium campus, `collapsed-core` can be used where core switches are the inter-connected to do EVPN\n4. The API uses a few pre-defined parameters and best-practices to generate the configs. It can be customized by using `evpn_options` in Site Setting / Network Template. (e.g. a different subnet for the underlay)\n\n#### Collapsed Core\nIn a small-medium campus, EVPN can also be enabled only at the core switches (up to 4) by assigning all participating switches with `collapsed-core role`. When there are more than 2 switches, a ring-like topology will be formed.\n\n#### ESI-Lag\nIf the access switchess does not have EVPN support, you can take advantage of EVPN by setting up ESI-Lag on distribution switches\n\n#### Leaf / Access / Collapsed-Core\nFor leaf nodes in a EVPN topology, you’d have to configure the IPs for networks that would participate in EVPN. Optionally, VRFs to isolate traffic from one tenant verus another',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'id?': type('string'),
      'name?': type('string'),
      'pod_names?': type({ '[string]': 'string' }).describe('Property key is the pod number'),
      switches: type(
        type({
          'deviceprofile_id?': 'string',
          'downlink_ips?': 'string[]',
          'downlinks?': 'string[]',
          'esilaglinks?': 'string[]',
          'evpn_id?': 'number.integer',
          'mac?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'pod?': type('number.integer >= 1 & number.integer <= 255').describe(
            'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
          ),
          'role?': type(
            "'core' | 'distribution' | 'access' | 'collapsed-core' | 'none' | 'esilag-access'",
          ).describe('use `role`==`none` to remove a switch from the topology'),
          'site_id?': 'string',
          'uplinks?': 'string[]',
        }),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(JunosEvpnTopologySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/evpn_topologies/{evpn_topology_id}',
    tags: ['Orgs Devices EVPN'],
    summary: 'getOrgEvpnTolopogy',
    description: 'Get One EVPN Topology Detail',
  })
  .input(type({ org_id: type('string.uuid'), evpn_topology_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/evpn_topologies/{evpn_topology_id}',
    tags: ['Orgs Devices EVPN'],
    summary: 'updateOrgEvpnTopology',
    description: 'Update the EVPN Topolgy',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      evpn_topology_id: type('string.uuid'),
      'id?': type('string'),
      'name?': type('string'),
      'pod_names?': type({ '[string]': 'string' }).describe('Property key is the pod number'),
      switches: type(
        type({
          'deviceprofile_id?': 'string',
          'downlink_ips?': 'string[]',
          'downlinks?': 'string[]',
          'esilaglinks?': 'string[]',
          'evpn_id?': 'number.integer',
          'mac?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'pod?': type('number.integer >= 1 & number.integer <= 255').describe(
            'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
          ),
          'role?': type(
            "'core' | 'distribution' | 'access' | 'collapsed-core' | 'none' | 'esilag-access'",
          ).describe('use `role`==`none` to remove a switch from the topology'),
          'site_id?': 'string',
          'uplinks?': 'string[]',
        }),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(JunosEvpnTopologySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/evpn_topologies/{evpn_topology_id}',
    tags: ['Orgs Devices EVPN'],
    summary: 'deleteOrgEvpnTopology',
    description: 'Delete the Org EVPN Topology',
  })
  .input(type({ org_id: type('string.uuid'), evpn_topology_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdGatewaytemplates = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/gatewaytemplates',
    tags: ['Orgs Gateway Templates'],
    summary: 'getOrgGatewayTemplates',
    description: 'Get Organization Gateway Templates',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(GatewaytemplateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdGatewaytemplates = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/gatewaytemplates',
    tags: ['Orgs Gateway Templates'],
    summary: 'createOrgGatewayTemplate',
    description: 'Create Org Gateway Template',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'additional_config_cmds?': type('string[]'),
      'bgp_config?': type({ '[string]': JunosBgpConfigSchema }),
      'created_time?': type('number'),
      'dhcpd_config?': type({
        '[string]': type({
          'dns_servers?': 'string.ip.v4[]',
          'dns_suffix?': 'string[]',
          'fixed_bindings?': type({
            '[string]': type({ ip: 'string.ip.v4', 'name?': 'string' }),
          }).describe('The property key is the device MAC address'),
          'gateway?': 'string.ip.v4',
          'ip_end?': 'string.ip.v4',
          'ip_start?': 'string.ip.v4',
          'servers?': 'string.ip.v4[]',
          'type?': "'local' | 'relay'",
        }),
      }).describe('The property key is the network name'),
      'extra_routes?': type({
        '[string]': type({ 'via?': 'string.ip.v4' }).describe(
          'The property key is a CIDR or name from `networks`',
        ),
      }),
      'gateway_matching?': TemplateGatewayMatchingSchema,
      'id?': type('string.uuid'),
      'ip_configs?': type({
        '[string]': type({ 'ip?': 'string.ip.v4', 'netmask?': 'string' }),
      }).describe('The property key is the network name'),
      'modified_time?': type('number'),
      name: type('string'),
      'networks?': type({ '[string]': NetworkSchema }).describe(
        'The property key is the network name',
      ),
      'oob_ip_config?': JunosOobIpConfigSchema,
      'path_preferences?': type({
        '[string]': type({
          'paths?': type({
            'cost?': 'number.integer',
            'gateway_ip?': type('string').describe(
              'if `type`==`local`, if a different gateway is desired',
            ),
            'internet_access?': type('boolean').describe(
              'when `type`==`vpn`, if this vpn path can be used for internet',
            ),
            'name?': 'string',
            'networks?': type('string[]').describe('if `type`==`local`'),
            'target_ips?': type('string[]').describe(
              'if `type`==`local`, if destination IP is to be replaced',
            ),
            'type?': "'local' | 'wan' | 'vpn' | 'tunnel'",
          }),
          'strategy?': "'ordered' | 'weighted' | 'ecmp'",
        }).describe('The property key is the path name'),
      }).describe('experimental'),
      'port_config?': type({ '[string]': JunosPortConfigGatewaySchema }).describe(
        'The property key is the port(s) name or range (e.g. "ge-0/0/0-10")',
      ),
      'routing_policies?': type({ '[string]': JunosRoutingPolicySchema }).describe(
        'The property key is the routing policy name',
      ),
      'service_policies?': type(
        type({
          'action?': "'allow' | 'deny'",
          'ewf?': type(
            type({
              'alert_only?': 'boolean',
              'block_message?': 'string',
              'enabled?': 'boolean',
              'profille?': "'strict' | 'standard'",
            }),
          ).array(),
          'idp?': JunosIdpConfigSchema,
          'local_routing?': type('boolean').describe('access within the same VRF'),
          'name?': 'string',
          'path_preferences?': type('string').describe(
            'by default, we derive all paths available and use them\noptionally, you can customize by using `path_preference`',
          ),
          'servicepolicy_id?': type('string.uuid').describe(
            'used to link servicepolicy defined at org level and overwrite some attributes',
          ),
          'services?': 'string[]',
          'tenants?': 'string[]',
        }),
      ).array(),
      'tunnel_configs?': type({ '[string]': GatewaytemplateTunnelConfigsSchema }).describe(
        'Property key is the tunnel name',
      ),
      'type?': type("'standalone' | 'spoke' | 'hub'"),
    }),
  )
  .output(GatewaytemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/gatewaytemplates/{gatewaytemplate_id}',
    tags: ['Orgs Gateway Templates'],
    summary: 'getOrgGatewayTemplate',
    description: 'Get Organization Gateway Template details',
  })
  .input(type({ org_id: type('string.uuid'), gatewaytemplate_id: type('string.uuid') }))
  .output(GatewaytemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/gatewaytemplates/{gatewaytemplate_id}',
    tags: ['Orgs Gateway Templates'],
    summary: 'updateOrgGatewayTemplate',
    description: 'Update Organization Gateway Template',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      gatewaytemplate_id: type('string.uuid'),
      'additional_config_cmds?': type('string[]'),
      'bgp_config?': type({ '[string]': JunosBgpConfigSchema }),
      'created_time?': type('number'),
      'dhcpd_config?': type({
        '[string]': type({
          'dns_servers?': 'string.ip.v4[]',
          'dns_suffix?': 'string[]',
          'fixed_bindings?': type({
            '[string]': type({ ip: 'string.ip.v4', 'name?': 'string' }),
          }).describe('The property key is the device MAC address'),
          'gateway?': 'string.ip.v4',
          'ip_end?': 'string.ip.v4',
          'ip_start?': 'string.ip.v4',
          'servers?': 'string.ip.v4[]',
          'type?': "'local' | 'relay'",
        }),
      }).describe('The property key is the network name'),
      'extra_routes?': type({
        '[string]': type({ 'via?': 'string.ip.v4' }).describe(
          'The property key is a CIDR or name from `networks`',
        ),
      }),
      'gateway_matching?': TemplateGatewayMatchingSchema,
      'id?': type('string.uuid'),
      'ip_configs?': type({
        '[string]': type({ 'ip?': 'string.ip.v4', 'netmask?': 'string' }),
      }).describe('The property key is the network name'),
      'modified_time?': type('number'),
      name: type('string'),
      'networks?': type({ '[string]': NetworkSchema }).describe(
        'The property key is the network name',
      ),
      'oob_ip_config?': JunosOobIpConfigSchema,
      'path_preferences?': type({
        '[string]': type({
          'paths?': type({
            'cost?': 'number.integer',
            'gateway_ip?': type('string').describe(
              'if `type`==`local`, if a different gateway is desired',
            ),
            'internet_access?': type('boolean').describe(
              'when `type`==`vpn`, if this vpn path can be used for internet',
            ),
            'name?': 'string',
            'networks?': type('string[]').describe('if `type`==`local`'),
            'target_ips?': type('string[]').describe(
              'if `type`==`local`, if destination IP is to be replaced',
            ),
            'type?': "'local' | 'wan' | 'vpn' | 'tunnel'",
          }),
          'strategy?': "'ordered' | 'weighted' | 'ecmp'",
        }).describe('The property key is the path name'),
      }).describe('experimental'),
      'port_config?': type({ '[string]': JunosPortConfigGatewaySchema }).describe(
        'The property key is the port(s) name or range (e.g. "ge-0/0/0-10")',
      ),
      'routing_policies?': type({ '[string]': JunosRoutingPolicySchema }).describe(
        'The property key is the routing policy name',
      ),
      'service_policies?': type(
        type({
          'action?': "'allow' | 'deny'",
          'ewf?': type(
            type({
              'alert_only?': 'boolean',
              'block_message?': 'string',
              'enabled?': 'boolean',
              'profille?': "'strict' | 'standard'",
            }),
          ).array(),
          'idp?': JunosIdpConfigSchema,
          'local_routing?': type('boolean').describe('access within the same VRF'),
          'name?': 'string',
          'path_preferences?': type('string').describe(
            'by default, we derive all paths available and use them\noptionally, you can customize by using `path_preference`',
          ),
          'servicepolicy_id?': type('string.uuid').describe(
            'used to link servicepolicy defined at org level and overwrite some attributes',
          ),
          'services?': 'string[]',
          'tenants?': 'string[]',
        }),
      ).array(),
      'tunnel_configs?': type({ '[string]': GatewaytemplateTunnelConfigsSchema }).describe(
        'Property key is the tunnel name',
      ),
      'type?': type("'standalone' | 'spoke' | 'hub'"),
    }),
  )
  .output(GatewaytemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/gatewaytemplates/{gatewaytemplate_id}',
    tags: ['Orgs Gateway Templates'],
    summary: 'deleteOrgGatewayTemplate',
    description: 'Delete Organization Gateway Template',
  })
  .input(type({ org_id: type('string.uuid'), gatewaytemplate_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdGuests = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/guests',
    tags: ['Orgs Guests'],
    summary: 'getOrgGuestAuthorizations',
    description: 'Get Org Guest Authorizations',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(GuestSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdGuestsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/guests/count',
    tags: ['Orgs Guests'],
    summary: 'countOrgGuestAuthorizations',
    description: 'Count Org Authorized Guest',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'distinct?': type("'auth_method' | 'ssid' | 'company'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdGuestsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/guests/search',
    tags: ['Orgs Guests'],
    summary: 'searchOrgGuestAuthorization',
    description: 'Search Authorized Guest',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'wlan_id?': type('string'),
      'auth_method?': type('string'),
      'ssid?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      next: 'string',
      results: type(
        type(
          type({
            ap: 'string',
            auth_method: 'string',
            authorized_expiring_time: 'number',
            authorized_time: 'number',
            company: 'string',
            email: 'string',
            name: 'string',
            ssid: 'string',
            timestamp: 'number',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdGuestsGuestMac = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/guests/{guest_mac}',
    tags: ['Orgs Guests'],
    summary: 'getOrgGuestAuthorization',
    description: 'Get Guest Authorization',
  })
  .input(type({ org_id: type('string.uuid'), guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
  .output(GuestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdGuestsGuestMac = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/guests/{guest_mac}',
    tags: ['Orgs Guests'],
    summary: 'updateOrgGuestAuthorization',
    description: 'Update Guest Authorization',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      'authorized?': type('boolean').describe('whether the guest is current authorized'),
      'authorized_expiring_time?': type('number.integer').describe(
        'when the authorization would expire',
      ),
      'authorized_time?': type('number.integer').describe('when the guest was authorized'),
      'company?': type('string').describe('optional, the info provided by user'),
      'email?': type('string.email').describe('optional, the info provided by user'),
      'field1?': type('string').describe('optional, the info provided by user'),
      'field2?': type('string'),
      'field3?': type('string'),
      'field4?': type('string'),
      'mac?': type('string').describe('mac'),
      'minutes?': type('number.integer').describe('minutes, the maximum is 259200 (180 days)'),
      'name?': type('string').describe('optional, the info provided by user'),
      'ssid?': type('string'),
      'wlan_id?': type('string.uuid'),
    }),
  )
  .output(GuestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdGuestsGuestMac = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/guests/{guest_mac}',
    tags: ['Orgs Guests'],
    summary: 'deleteOrgGuestAuthorization',
    description: 'Delete Guest Authorization',
  })
  .input(type({ org_id: type('string.uuid'), guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdInsightsSitesSle = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/insights/sites-sle',
    tags: ['Orgs SLEs'],
    summary: 'getOrgSitesSle',
    description: 'Get Org Sites SLE',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'sle?': type("'wan' | 'wired' | 'wifi'"),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'duration?': type('string'),
      'interval?': type('string'),
    }),
  )
  .output(
    type(type(OrgSiteSleWifiResponseSchema).or(OrgSiteSleWiredResponseSchema)).or(
      OrgSiteSleWanResponseSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdInsightsMetric = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/insights/{metric}',
    tags: ['Orgs SLEs'],
    summary: 'getOrgSle',
    description: 'Get Org SLEs (all/worst sites, Mx Edges, ...)',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      metric: type('string'),
      'sle?': type('string'),
      'duration?': type('string'),
      'interval?': type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(
    type({
      end: 'number',
      interval: 'number',
      limit: 'number',
      results: type(type({ '[string]': 'unknown' }))
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number',
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdInventory = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/inventory',
    tags: ['Orgs Inventory'],
    summary: 'getOrgInventory',
    description:
      'Get Org Inventory\n\n### VC (Virtual-Chassis) Management\nIdeally VC should be managed as a single device - where - one managed entity where config / monitoring is anchored against (with a stable identify MAC) - all members appears in the inventory\n\nIn our implementation, we strive to achieve that without manual user configurations by \n1. during claim or adoption a VC, we require FPC0 to exist and will use its MAC as identify for the entire chassis\n2. other VC members will be automatically populated when they’re all present\n\nThe perceivable result is \n1. from `/sites/:site_id/stats/devices/:fpc0_mac` API, you’d see the VC where module_stat contains the VC members \n2. from `/orgs/:org_id/inventory?vc=true` API, you’d see all VC members with vc_mac pointing to the FPC0',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'serial?': type('string'),
      'model?': type('string'),
      'type?': type("'ap' | 'switch' | 'gateway' | 'mxedge'"),
      'mac?': type('string'),
      'site_id?': type('string'),
      'vc_mac?': type('string'),
      'vc?': type('string'),
      'unassigned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(type(InventorySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdInventory = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/inventory',
    tags: ['Orgs Inventory'],
    summary: 'addOrgInventory',
    description: 'Add Device to Org Inventory',
    successDescription: 'OK - if any of entries are valid or there’s no errors',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(ResponseInventorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdInventory = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/inventory',
    tags: ['Orgs Inventory'],
    summary: 'updateOrgInventoryAssignment',
    description: 'Update Org Inventory',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'disable_auto_config?': type('boolean').describe(
        'if `op`==`assign`, a cloud-ready switch/gateway will be managed/configured by Mist by default, this disabled the behavior',
      ),
      'macs?': type('string[]').describe(
        'if `op`==`assign`, `op`==`unassign`,  `op`==`manage`or `op`==`unmanage` , list of MAC, e.g. ["5c5b350e0001"]',
      ),
      'managed?': type('boolean').describe(
        'if `op`==`assign`, an adopted switch/gateway will not be managed/configured by Mist by default, this enables the behavior',
      ),
      'no_reassign?': type('boolean').describe(
        'if `op`==`assign`, if true, treat site assignment against an already assigned AP as error',
      ),
      op: type("'assign' | 'unassign' | 'delete' | 'manage' | 'unmanage'").describe(
        '* if `op`== `manage`: Upgrade to mist-managed\n* if `op`== `unmanage`: Downgrade to basic monitoring\n* if `op`== `assign`: Assign inventory to a site\n* if `op`== `unassign`: Unassign inventory to a site\n* if `op`== `delete`: Delete multiple inventory from org\n',
      ),
      'serials?': type('string[]').describe(
        'if `op`==`delete`, list of serial numbers, e.g. ["FXLH2015150025"]',
      ),
      'site_id?': type('string.uuid').describe('if `op`==`assign`, target site id'),
    }),
  )
  .output(type({ error: 'string[]', op: "'delete' | 'assign'", success: 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdInventoryReevaluateAutoAssignment = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/inventory/reevaluate_auto_assignment',
    tags: ['Orgs Inventory'],
    summary: 'reevaluateOrgAutoAssignment',
    description: 'Reevaluate Auto Assignment',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdInventoryReplace = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/inventory/replace',
    tags: ['Orgs Inventory'],
    summary: 'replaceOrgDevices',
    description:
      'It’s a common request we get from the customers. When a AP HW has problem and need a replacement, they would want to copy the existing attributes (Device Config) of this old AP to the new one. It can be done by providing the MAC of a device that’s currently in the inventory but not assigned. The Device replaced will become unassigned.\n\n**Note:** For Gateway devices only like-for-like replacements (can only replace a SRX320 with a SRX320 and not some otehr model) are allowed.',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'discard?': type('string[]').describe('attributes that you don’t want to copy'),
      inventory_mac: type('string').describe(
        'mac of the inventory that will be replacing the old one. It has to be claimed and unassigned.',
      ),
      mac: type('string').describe('device mac'),
      site_id: type('string.uuid').describe('the site_id of the device to be replaced'),
    }),
  )
  .output(type({ error: 'string[]', op: "'delete' | 'assign'", success: 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdInvites = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/invites',
    tags: ['Orgs Invites'],
    summary: 'inviteOrgAdmin',
    description:
      'If the request is successful, an email will also be sent to the user with a link to ```https://manage.mist.com/verify/invite?token=:token&expire=1459632743&org=OrgName```',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'admin_id?': type('string.uuid'),
      email: type('string.email'),
      'enable_two_factor?': type('boolean'),
      first_name: type('string').describe('for an invite, this is the original first name used'),
      'hours?': type('number.integer >= 1 & number.integer <= 168').describe(
        'how long the invite should be valid',
      ),
      last_name: type('string').describe('for an invite, this is the original last name used'),
      'oauth_google?': type('boolean'),
      'phone?': type('string').describe('phone number (numbers only, including country code)'),
      'phone2?': type('string').describe(
        'secondary phone number (numbers only, including country code)',
      ),
      'privileges?': type(type(PrivilegesSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('list of privileges the admin has on the MSP / Orgs / OrgGroups'),
      'session_expiry?': type('number.integer'),
      'tags?': type('string[]'),
      'two_factor_verified?': type('boolean').describe('two factor status'),
      'via_sso?': type('string').describe(
        'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdInvitesInviteId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/invites/{invite_id}',
    tags: ['Orgs Invites'],
    summary: 'updateOrgAdminInvite',
    description: 'Update Admin Invite',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      invite_id: type('string.uuid'),
      'admin_id?': type('string.uuid'),
      email: type('string.email'),
      'enable_two_factor?': type('boolean'),
      first_name: type('string').describe('for an invite, this is the original first name used'),
      'hours?': type('number.integer >= 1 & number.integer <= 168').describe(
        'how long the invite should be valid',
      ),
      last_name: type('string').describe('for an invite, this is the original last name used'),
      'oauth_google?': type('boolean'),
      'phone?': type('string').describe('phone number (numbers only, including country code)'),
      'phone2?': type('string').describe(
        'secondary phone number (numbers only, including country code)',
      ),
      'privileges?': type(type(PrivilegesSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('list of privileges the admin has on the MSP / Orgs / OrgGroups'),
      'session_expiry?': type('number.integer'),
      'tags?': type('string[]'),
      'two_factor_verified?': type('boolean').describe('two factor status'),
      'via_sso?': type('string').describe(
        'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdInvitesInviteId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/invites/{invite_id}',
    tags: ['Orgs Invites'],
    summary: 'uninviteOrgAdmin',
    description: 'Delete Admin Invite',
  })
  .input(type({ org_id: type('string.uuid'), invite_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdJsiDevices = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/jsi/devices',
    tags: ['Orgs JSI'],
    summary: 'getOrgJsiDevices',
    description: 'Get all devices that connected to JSI',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'model?': type('string'),
      'serial?': type('string'),
      'mac?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'ext_ip?': type('string').describe('when available'),
        'last_seen?': 'number.integer',
        'mac?': 'string',
        'model?': 'string',
        'serial?': 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdJsiDevicesOutboundSshCmd = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/jsi/devices/outbound_ssh_cmd',
    tags: ['Orgs JSI'],
    summary: 'adoptOrgJsiDevice',
    description: 'Adopt JSI devices\n',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type({ 'cmd?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdJsiDevicesDeviceMacShell = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/jsi/devices/{device_mac}/shell',
    tags: ['Orgs JSI'],
    summary: 'createOrgJsiDeviceShellSession',
    description: 'Create Shell Session',
  })
  .input(type({ org_id: type('string.uuid'), device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
  .output(type({ 'session?': 'string', 'url?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdJsiDevicesDeviceMacUpgrade = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/jsi/devices/{device_mac}/upgrade',
    tags: ['Orgs JSI'],
    summary: 'upgradeOrgJsiDevice',
    description: 'Upgrade',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      'version?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdJsiInventory = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/jsi/inventory',
    tags: ['Orgs JSI'],
    summary: 'getOrgJsiPastPurchases',
    description: 'This gets all devices purchased from the accounts associated with the Org',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'model?': type('string'),
      'serial?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'contract_end_time?': 'number.integer',
        'contract_id?': 'string',
        'contract_sku?': 'string',
        'contract_start_time?': 'number.integer',
        'customer_po?': type('string').describe('po number associated with this SKU'),
        'distributor?': type('string').describe('distributor name'),
        'eol_time?': type('number.integer').describe('end of life time'),
        'eos_time?': type('number.integer').describe('end of support time'),
        'installed_address?': type('string').describe(
          'address where the device is installed. It is a combination of address , region , country , zip',
        ),
        'model?': type('string').describe('model of the install base inventory'),
        'order_id?': type('string').describe('order ID associated with this SKU'),
        'reseller?': type('string').describe('reseller name'),
        'serial?': type('string').describe('serial Number of the inventory'),
        'sku?': type('string').describe('serviceable device stock'),
        'type?': "'ap' | 'switch' | 'gateway'",
        'warranty_end_time?': 'number.integer',
        'warranty_start_time?': 'number.integer',
        'warranty_type?': 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdJunosRegisterCmd = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/junos/register_cmd',
    tags: ['Orgs Devices'],
    summary: 'getOrgJunosDevicesRegistrationCommands',
    description: 'Junos devices running mist agents can be managed/adopted by Mist.',
    deprecated: true,
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type({
      registration_code: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Mist org-level registration code (JWT)'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdLicenses = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/licenses',
    tags: ['Orgs Licenses'],
    summary: 'getOrgLicencesSummary',
    description: 'Get the list of licenses',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(LicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdLicenses = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/licenses',
    tags: ['Orgs Licenses'],
    summary: 'moveOrDeleteOrgLicenseToAnotherOrg',
    description:
      'Move, Undo Move or Delete Org License to Another Org\nIf the admin has admin privilege against the `org_id` and `dst_org_id`, he can move some of the licenses to another Org. Given that: \n1. the specified license is currently active \n2. there’s enough licenses left in the specified license (by subscription_id) \n3. there will still be enough entitled licenses for the type of license after the amendment',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'amendment_id?': type('string.uuid').describe(
        'if `op`==`unamend`, the ID of the operation to cancel',
      ),
      'dst_org_id?': type('string.uuid').describe(
        'if `op`==`amend`, the id of the org where the licence is moved',
      ),
      'notes?': type('string').describe('if `op`==`annotate`'),
      op: type("'amend' | 'unamend' | 'delete' | 'annotate'").describe(
        'to move a license, use the `amend` operation',
      ),
      'quantity?': type('number.integer').describe(
        'if `op`==`amend`, the number of licences to mo',
      ),
      'subscription_id?': type('string').describe(
        'if `op`==`amend`, the ID of the subscription to use',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdLicensesUsages = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/licenses/usages',
    tags: ['Orgs Licenses'],
    summary: 'getOrgLicencesBySite',
    description:
      'Get Licenses Usage by Sites\nThis shows license usage (i.e. needed) based on the features enabled for the site.',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type(
      type(
        type({
          'for_site?': 'boolean',
          'fully_loaded?': type({ '[string]': 'number.integer' }).describe(
            'The property key is the service name (e.g. "SUB-MAN")',
          ),
          num_devices: 'number.integer',
          site_id: 'string.uuid',
          usages: type({ '[string]': 'number.integer' }).describe(
            'subscriptions and their quantities. The property key is the service name (e.g. "SUB-MAN")',
          ),
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdLogs = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/logs',
    tags: ['Orgs Logs'],
    summary: 'getOrgLogs',
    description: 'Get a list of change logs for the current Org',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'site_id?': type('string'),
      'admin_name?': type('string'),
      'message?': type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(
        type(
          type({
            admin_id: type('string.uuid | null').describe('admin id'),
            admin_name: type('string | null').describe(
              'name of the admin that performs the action',
            ),
            'after?': type({}).describe('field values after the change'),
            'before?': type({}).describe('field values prior to the change'),
            'for_site?': 'boolean',
            'id?': 'string.uuid',
            message: type('string').describe('log message'),
            org_id: type('string.uuid').describe('org id'),
            site_id: type('string.uuid').describe('site id'),
            timestamp: type('number').describe('start time, in epoch'),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdLogsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/logs/count',
    tags: ['Orgs Logs'],
    summary: 'countOrgLogsByDistinctAttributes',
    description: 'Count by Distinct Attributes of Audit Logs',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      distinct: type("'admin_id' | 'admin_name' | 'message' | 'site_id'"),
      'admin_id?': type('string'),
      'admin_name?': type('string'),
      'site_id?': type('string'),
      'message?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdMapsImport = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/maps/import',
    tags: ['Orgs Maps'],
    summary: 'importOrgMaps',
    description:
      'Import data from files is a multipart POST which has an file, an optional json, and an optional csv, to create floorplan, assign matching inventory to specific site, place ap if name or mac matches\n\n# CSV File Format\n```csv\nVendor AP name,Mist AP Mac\nUS Office AP-2 - 5c:5b:35:00:00:02,5c5b35000002\n``` ',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type({
      aps: type(
        type(
          type({
            'action?':
              "'placed' | 'assigned-placed' | 'named-placed' | 'assigned-named-placed' | 'ignored'",
            'floorplan_id?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'height?': 'number',
            mac: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'map_id?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'orientation?': 'number',
            'reason?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'floorplans?': type(
        type(
          type({
            'action?': "'imported' | 'ignored'",
            'id?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'map_id?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'name?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'reason?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      site_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'summary?': type({
        num_ap_assigned: 'number',
        'num_inv_assigned?': 'number',
        'num_map_assigned?': 'number',
      }),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdMxclusters = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/mxclusters',
    tags: ['Orgs MxClusters'],
    summary: 'getOrgMxEdgeClusters',
    description: 'Get MxEdge Clusters',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(MxclusterSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdMxclusters = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/mxclusters',
    tags: ['Orgs MxClusters'],
    summary: 'createOrgMxEdgeCluster',
    description: 'Create MxCluster',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'mist_das?': MxedgeDasSchema,
      'mist_nac?': MxclusterNacSchema,
      'modified_time?': type('number'),
      'name?': type('string'),
      'proxy?': type({ 'url?': 'string' }).describe('Proxy Configuration to talk to Mist'),
      'radsec?': MxclusterRadsecSchema,
      'radsec_tls?': type({ 'keypair?': 'string' }),
      'site_id?': type('string.uuid'),
      'tunterm_ap_subnets?': type('string[]').describe(
        'list of subnets where we allow AP to establish Mist Tunnels from',
      ),
      'tunterm_dhcpd_config?': type({
        'enabled?': 'boolean',
        'servers?': 'string[]',
        'type?': "'relay'",
      })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['enabled', 'servers', 'type'].includes(key) ||
              type({ 'enabled?': 'boolean', 'servers?': 'string[]', 'type?': "'relay'" }).allows(
                value,
              ),
          ),
        )
        .describe(
          'DHCP server/relay configuration of Mist Tunneled VLANs. The property key is the VLAN ID',
        ),
      'tunterm_extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
        'extra routes for Mist Tunneled VLANs. The property key is a CIDR',
      ),
      'tunterm_hosts?': type('string[]').describe(
        'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
      ),
      'tunterm_hosts_order?': type('number.integer[]').describe('list of index of tunterm_hosts'),
      'tunterm_hosts_selection?': type("'shuffle' | 'shuffle-by-site' | 'ordered'").describe(
        'Ordering of tunterm_hosts for mxedge within the same mxcluster. \n* When `shuffle`, the ordering of tunterm_hosts is randomized by the device’s MAC. \n* When `shuffle-by-site`, we shuffle by site_id+tunnel_id (so when client connects to a specific Tunnel, it will go to the same (order of) mxedge, and we load-balancing between tunnels). \n* When `ordered`, the order is decided by tunterm_hosts_order',
      ),
      'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
      'tunterm_monitoring_disabled?': type('boolean'),
    }),
  )
  .output(MxclusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdMxclustersMxclusterId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/mxclusters/{mxcluster_id}',
    tags: ['Orgs MxClusters'],
    summary: 'getOrgMxEdgeCluster',
    description: 'Get Org MxEdge Cluster Details',
  })
  .input(type({ org_id: type('string.uuid'), mxcluster_id: type('string.uuid') }))
  .output(MxclusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdMxclustersMxclusterId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/mxclusters/{mxcluster_id}',
    tags: ['Orgs MxClusters'],
    summary: 'updateOrgMxEdgeCluster',
    description: 'Update Org MxEdge Cluster',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      mxcluster_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'mist_das?': MxedgeDasSchema,
      'mist_nac?': MxclusterNacSchema,
      'modified_time?': type('number'),
      'name?': type('string'),
      'proxy?': type({ 'url?': 'string' }).describe('Proxy Configuration to talk to Mist'),
      'radsec?': MxclusterRadsecSchema,
      'radsec_tls?': type({ 'keypair?': 'string' }),
      'site_id?': type('string.uuid'),
      'tunterm_ap_subnets?': type('string[]').describe(
        'list of subnets where we allow AP to establish Mist Tunnels from',
      ),
      'tunterm_dhcpd_config?': type({
        'enabled?': 'boolean',
        'servers?': 'string[]',
        'type?': "'relay'",
      })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['enabled', 'servers', 'type'].includes(key) ||
              type({ 'enabled?': 'boolean', 'servers?': 'string[]', 'type?': "'relay'" }).allows(
                value,
              ),
          ),
        )
        .describe(
          'DHCP server/relay configuration of Mist Tunneled VLANs. The property key is the VLAN ID',
        ),
      'tunterm_extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
        'extra routes for Mist Tunneled VLANs. The property key is a CIDR',
      ),
      'tunterm_hosts?': type('string[]').describe(
        'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
      ),
      'tunterm_hosts_order?': type('number.integer[]').describe('list of index of tunterm_hosts'),
      'tunterm_hosts_selection?': type("'shuffle' | 'shuffle-by-site' | 'ordered'").describe(
        'Ordering of tunterm_hosts for mxedge within the same mxcluster. \n* When `shuffle`, the ordering of tunterm_hosts is randomized by the device’s MAC. \n* When `shuffle-by-site`, we shuffle by site_id+tunnel_id (so when client connects to a specific Tunnel, it will go to the same (order of) mxedge, and we load-balancing between tunnels). \n* When `ordered`, the order is decided by tunterm_hosts_order',
      ),
      'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
      'tunterm_monitoring_disabled?': type('boolean'),
    }),
  )
  .output(MxclusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdMxclustersMxclusterId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/mxclusters/{mxcluster_id}',
    tags: ['Orgs MxClusters'],
    summary: 'deleteOrgMxEdgeCluster',
    description: 'Delete Org MXEdge Cluster',
  })
  .input(type({ org_id: type('string.uuid'), mxcluster_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdMxedges = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/mxedges',
    tags: ['Orgs MxEdges'],
    summary: 'getOrgMxEdges',
    description: 'Get Org MxEdges',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'for_sites?': type("'any' | 'true' | 'false'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(type(MxedgeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdMxedges = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/mxedges',
    tags: ['Orgs MxEdges'],
    summary: 'createOrgMxEdge',
    description: 'Create MxEdge',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'magic?': type('string'),
      model: type('string'),
      'modified_time?': type('number'),
      'mxagent_registered?': type('boolean'),
      'mxcluster_id?': type('string.uuid').describe('MxCluster this MxEdge belongs to'),
      'mxedge_mgmt?': type({ 'mist_password?': 'string', 'root_password?': 'string' }),
      name: type('string'),
      'ntp_servers?': type('string[]'),
      'oob_ip_config?': type({
        'dns?': type('string[]').describe('if `type`=`static`'),
        'gateway?': type('string').describe('if `type`=`static`'),
        'ip?': type('string').describe('if `type`=`static`'),
        'netmask?': type('string').describe('if `type`=`static`'),
        'type?': "'static' | 'dhcp'",
      }).describe('ip configuration of the Mist Edge out-of-band management interface'),
      'proxy?': type({ 'url?': type('string').describe('Proxy Configuration to talk to Mist') }),
      'services?': type('string[]').describe('list of services to run, tunterm only for now'),
      'site_id?': type('string.uuid'),
      'tunterm_dhcpd_config?': type({
        'enabled?': 'boolean',
        'servers?': type('string[]').describe('list of DHCP servers; required if `type`==`relay`'),
        'type?': "'relay'",
      })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['enabled', 'servers', 'type'].includes(key) ||
              type({
                'enabled?': 'boolean',
                'servers?': type('string[]').describe(
                  'list of DHCP servers; required if `type`==`relay`',
                ),
                'type?': "'relay'",
              }).allows(value),
          ),
        )
        .describe('global and per-VLAN. The property key is the VLAN ID'),
      'tunterm_extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
        'The property key is a CIDR',
      ),
      'tunterm_igmp_snooping_config?': type({
        'enabled?': 'boolean',
        'querier?': type({
          'max_response_time?': type('number.integer').describe(
            'querier’s query response interval, in tenths-of-seconds',
          ),
          'mtu?': type('number.integer').describe(
            'the MTU we use (needed when forming large IGMPv3 Reports)',
          ),
          'query_interval?': type('number.integer').describe(
            'querier’s query interval, in seconds',
          ),
          'robustness?': type('number.integer >= 1 & number.integer <= 7').describe(
            'querier’s robustness ',
          ),
          'version?': type('number.integer').describe('querier’s maximum protocol version'),
        }),
        'vlan_ids?': type('number.integer[]').describe(
          'the list of vlans on which tunterm performs IGMP snooping',
        ),
      }),
      'tunterm_ip_config?': type({
        gateway: 'string',
        ip: type('string').describe('untagged VLAN'),
        netmask: 'string',
      }).describe('ip configuration of the Mist Tunnel interface'),
      'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
      'tunterm_other_ip_configs?': type({
        '[string]': type({ ip: 'string', netmask: 'string' }),
      }).describe('ip configs by VLAN ID. The property key is the VLAN ID'),
      'tunterm_port_config?': type({
        'downstream_ports?': type('string[]').describe(
          'list of ports to be used for downstream (to AP) purpose',
        ),
        'separate_upstream_downstream?': type('boolean').describe(
          'weather to separate upstream / downstream ports. default is false where all ports will be used.',
        ),
        'upstream_port_vlan_id?': type('number.integer').describe(
          'native VLAN id for upstream ports',
        ),
        'upstream_ports?': type('string[]').describe(
          'list of ports to be used for upstrea purpose (to LAN)',
        ),
      }).describe('ethernet port configurations'),
      'tunterm_registered?': type('boolean'),
      'tunterm_switch_config?': type({ 'enabled?': 'boolean' })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['enabled'].includes(key) ||
              type({
                'port_vlan_id?': 'number.integer',
                'vlan_ids?': type('number.integer | string').array(),
              }).allows(value),
          ),
        )
        .describe('if custom vlan settings are desired'),
      'versions?': type({ 'mxagent?': 'string', 'tuntnerm?': 'string' }),
    }),
  )
  .output(MxedgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdMxedgesAssign = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/mxedges/assign',
    tags: ['Orgs MxEdges'],
    summary: 'assignOrgMxEdgeToSite',
    description: 'Assign Org MxEdge to Site',
    successDescription: 'OK - list only devices that has deviceprofile_id changed',
  })
  .input(
    type({ org_id: type('string.uuid'), mxedge_ids: type('string[]'), site_id: type('string') }),
  )
  .output(type({ success: 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdMxedgesClaim = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/mxedges/claim',
    tags: ['Orgs MxEdges'],
    summary: 'claimOrgMxEdge',
    description:
      'For a Mist Edge in default state, it will show a random claim code like `135-546-673` which you can “claim” it into your Org',
  })
  .input(type({ org_id: type('string.uuid'), code: type('string') }))
  .output(type({ id: 'string.uuid', magic: 'string' }).describe(''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdMxedgesUnassign = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/mxedges/unassign',
    tags: ['Orgs MxEdges'],
    summary: 'unassignOrgMxEdgeFromSite',
    description: 'Unassign Org MxEdge from Site',
    successDescription: 'OK - list only devices that has deviceprofile_id changed',
  })
  .input(type({ org_id: type('string.uuid'), mxedge_ids: type('string[]') }))
  .output(type({ success: 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdMxedgesUpgrade = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/mxedges/upgrade',
    tags: ['Orgs MxEdges'],
    summary: 'getOrgMxEdgeUpgrades',
    description: 'Get Mist Edge Upgrades',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(MxedgeUpgradeResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdMxedgesUpgrade = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/mxedges/upgrade',
    tags: ['Orgs MxEdges'],
    summary: 'upgradeOrgMxEdges',
    description: 'Upgrade Mist Edges',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'allow_downgrades?': type({
        'mxagent?': 'boolean',
        'mxdas?': 'boolean',
        'mxocproxy?': 'boolean',
        'radsecproxy?': 'boolean',
        'tunterm?': 'boolean',
      }).describe(
        'whether downgrade is allowed when running version is higher than expected version for each service',
      ),
      'channel?': type("'stable' | 'beta' | 'alpha'").describe(
        'upgrade channel to follow, stable (default) / beta / alpha',
      ),
      'distro?': type('string').describe(
        'distro upgrade, optional, to specific codename (e.g. bullseye) with highest qualified versions',
      ),
      mxedge_ids: type('string.uuid[]').describe(
        'list of mxedge IDs to upgrade. If not specified, it means all the org mxedges.',
      ),
      'strategy?': type("'big_bang' | 'serial'").describe(
        '* `big_bang`: upgrade all at once\n* `serial`: one at a time\n',
      ),
      'versions?': type({
        mxagent: 'string',
        'mxdas?': 'string',
        'mxocproxy?': 'string',
        'radsecproxy?': 'string',
        tunterm: 'string',
      }).describe('version to upgrade for each service, optional (ignored if distro upgrade)'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdMxedgesUpgradeUpgradeId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/mxedges/upgrade/{upgrade_id}',
    tags: ['Orgs MxEdges'],
    summary: 'getOrgMxEdgeUpgrade',
    description: 'Get Mist Edge Upgrade',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid'), upgrade_id: type('string.uuid') }))
  .output(MxedgeUpgradeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdMxedgesVersion = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/mxedges/version',
    tags: ['Orgs MxEdges'],
    summary: 'getOrgMxEdgeUpgradeInfo',
    description: 'Get Mist Edge Upgrade Information',
  })
  .input(type({ org_id: type('string.uuid'), 'channel?': type("'stable' | 'beta' | 'alpha'") }))
  .output(
    type(type(type({ 'default?': 'boolean', package: 'string', version: 'string' })).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdMxedgesMxedgeId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/mxedges/{mxedge_id}',
    tags: ['Orgs MxEdges'],
    summary: 'getOrgMxEdge',
    description: 'Get Org MxEdge details',
  })
  .input(type({ org_id: type('string.uuid'), mxedge_id: type('string.uuid') }))
  .output(MxedgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdMxedgesMxedgeId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/mxedges/{mxedge_id}',
    tags: ['Orgs MxEdges'],
    summary: 'updateOrgMxEdge',
    description: 'Update Org MxEdge',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      mxedge_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'magic?': type('string'),
      model: type('string'),
      'modified_time?': type('number'),
      'mxagent_registered?': type('boolean'),
      'mxcluster_id?': type('string.uuid').describe('MxCluster this MxEdge belongs to'),
      'mxedge_mgmt?': type({ 'mist_password?': 'string', 'root_password?': 'string' }),
      name: type('string'),
      'ntp_servers?': type('string[]'),
      'oob_ip_config?': type({
        'dns?': type('string[]').describe('if `type`=`static`'),
        'gateway?': type('string').describe('if `type`=`static`'),
        'ip?': type('string').describe('if `type`=`static`'),
        'netmask?': type('string').describe('if `type`=`static`'),
        'type?': "'static' | 'dhcp'",
      }).describe('ip configuration of the Mist Edge out-of-band management interface'),
      'proxy?': type({ 'url?': type('string').describe('Proxy Configuration to talk to Mist') }),
      'services?': type('string[]').describe('list of services to run, tunterm only for now'),
      'site_id?': type('string.uuid'),
      'tunterm_dhcpd_config?': type({
        'enabled?': 'boolean',
        'servers?': type('string[]').describe('list of DHCP servers; required if `type`==`relay`'),
        'type?': "'relay'",
      })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['enabled', 'servers', 'type'].includes(key) ||
              type({
                'enabled?': 'boolean',
                'servers?': type('string[]').describe(
                  'list of DHCP servers; required if `type`==`relay`',
                ),
                'type?': "'relay'",
              }).allows(value),
          ),
        )
        .describe('global and per-VLAN. The property key is the VLAN ID'),
      'tunterm_extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
        'The property key is a CIDR',
      ),
      'tunterm_igmp_snooping_config?': type({
        'enabled?': 'boolean',
        'querier?': type({
          'max_response_time?': type('number.integer').describe(
            'querier’s query response interval, in tenths-of-seconds',
          ),
          'mtu?': type('number.integer').describe(
            'the MTU we use (needed when forming large IGMPv3 Reports)',
          ),
          'query_interval?': type('number.integer').describe(
            'querier’s query interval, in seconds',
          ),
          'robustness?': type('number.integer >= 1 & number.integer <= 7').describe(
            'querier’s robustness ',
          ),
          'version?': type('number.integer').describe('querier’s maximum protocol version'),
        }),
        'vlan_ids?': type('number.integer[]').describe(
          'the list of vlans on which tunterm performs IGMP snooping',
        ),
      }),
      'tunterm_ip_config?': type({
        gateway: 'string',
        ip: type('string').describe('untagged VLAN'),
        netmask: 'string',
      }).describe('ip configuration of the Mist Tunnel interface'),
      'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
      'tunterm_other_ip_configs?': type({
        '[string]': type({ ip: 'string', netmask: 'string' }),
      }).describe('ip configs by VLAN ID. The property key is the VLAN ID'),
      'tunterm_port_config?': type({
        'downstream_ports?': type('string[]').describe(
          'list of ports to be used for downstream (to AP) purpose',
        ),
        'separate_upstream_downstream?': type('boolean').describe(
          'weather to separate upstream / downstream ports. default is false where all ports will be used.',
        ),
        'upstream_port_vlan_id?': type('number.integer').describe(
          'native VLAN id for upstream ports',
        ),
        'upstream_ports?': type('string[]').describe(
          'list of ports to be used for upstrea purpose (to LAN)',
        ),
      }).describe('ethernet port configurations'),
      'tunterm_registered?': type('boolean'),
      'tunterm_switch_config?': type({ 'enabled?': 'boolean' })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['enabled'].includes(key) ||
              type({
                'port_vlan_id?': 'number.integer',
                'vlan_ids?': type('number.integer | string').array(),
              }).allows(value),
          ),
        )
        .describe('if custom vlan settings are desired'),
      'versions?': type({ 'mxagent?': 'string', 'tuntnerm?': 'string' }),
    }),
  )
  .output(MxedgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdMxedgesMxedgeId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/mxedges/{mxedge_id}',
    tags: ['Orgs MxEdges'],
    summary: 'deleteOrgMxEdge',
    description: 'Delete Org MxEdge',
  })
  .input(type({ org_id: type('string.uuid'), mxedge_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdMxedgesMxedgeIdRestart = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/mxedges/{mxedge_id}/restart',
    tags: ['Orgs MxEdges'],
    summary: 'restartOrgMxEdge',
    description:
      'In the case where a Mist Edge is replaced, you would need to unregister it. Which disconnects the currently the connected Mist Edge and allow another to register.',
  })
  .input(type({ org_id: type('string.uuid'), mxedge_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdMxedgesMxedgeIdServicesTuntermBouncePort = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/mxedges/{mxedge_id}/services/tunterm/bounce_port',
    tags: ['Orgs MxEdges'],
    summary: 'bounceOrgMxEdgeDataPorts',
    description: 'Bounce TunTerm Data Ports',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      mxedge_id: type('string.uuid'),
      'hold_time?': type('number.integer').describe(
        'in milli seconds, hold time between multiple port bounces',
      ),
      ports: type('string[]').describe('list of ports to bounce'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdMxedgesMxedgeIdServicesNameAction = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/mxedges/{mxedge_id}/services/{name}/{action}',
    tags: ['Orgs MxEdges'],
    summary: 'controlOrgMxEdgeServices',
    description: 'Control Services on a Mist Edge',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      mxedge_id: type('string.uuid'),
      name: type("'tunterm' | 'radsecproxy' | 'mxagent' | 'mxocproxy' | 'mxdas'"),
      action: type("'restart' | 'start' | 'stop'"),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdMxedgesMxedgeIdSupport = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/mxedges/{mxedge_id}/support',
    tags: ['Orgs MxEdges'],
    summary: 'uploadOrgMxEdgeSupportFiles',
    description: 'Support / Upload Mist Edge support files',
  })
  .input(type({ org_id: type('string.uuid'), mxedge_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdMxedgesMxedgeIdUnregister = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/mxedges/{mxedge_id}/unregister',
    tags: ['Orgs MxEdges'],
    summary: 'unregisterOrgMxEdge',
    description:
      'In the case where a Mist Edge is replaced, you would need to unregister it. Which disconnects the currently the connected Mist Edge and allow another to register.',
  })
  .input(type({ org_id: type('string.uuid'), mxedge_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdMxedgesMxedgeIdUpgrade = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/mxedges/{mxedge_id}/upgrade',
    tags: ['Orgs MxEdges'],
    summary: 'upgradeOrgMxEdge',
    description: 'Upgrade MxEdge',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      mxedge_id: type('string.uuid'),
      'channel?': type("'stable' | 'beta' | 'alpha'").describe(
        'upgrade channel to follow, stable (default) / beta / alpha',
      ),
      'mxedge_ids?': type('string[]').describe('list of mxedge IDs to upgrade'),
      'versions?': type({ 'mxagent?': 'string', 'tunterm?': 'string' }).describe(
        'version to upgrade for each service, optional, current (assumed) / latest / default / specific version (e.g. 2.5.100)',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdMxtunnels = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/mxtunnels',
    tags: ['Orgs MxTunnels'],
    summary: 'getOrgMxTunnels',
    description: 'Get Org MxTiunnels',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(MxtunnelSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdMxtunnels = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/mxtunnels',
    tags: ['Orgs MxTunnels'],
    summary: 'createOrgMxTunnel',
    description: 'Create MxTunnel',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'anchor_mxtunnel_ids?': type('string.uuid[]').describe(
        'list of anchor mxtunnels used for forming edge to edge tunnels',
      ),
      'auto_preemption?': type({
        'day_of_week?': "'any' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'",
        'enabled?': type('boolean').describe('whether auto preemption should happen'),
        'time_of_day?': type('string').describe(
          'any / HH:MM (24-hour format). Preemption will happen within 15 mins of this time',
        ),
      }),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'hello_interval?': type('number.integer >= 1 & number.integer <= 300 | null').describe(
        'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by `hello_retries`.',
      ),
      'hello_retries?': type('number.integer >= 2 & number.integer <= 30 | null'),
      'id?': type('string.uuid'),
      'ipsec?': type({
        'dns_servers?': 'string[] | null',
        'dns_suffix?': 'string[]',
        'enabled?': 'boolean',
        'extra_routes?': type(type({ 'dest?': 'string', 'next_hop?': 'string.ip.v4' })).array(),
        'split_tunnel?': 'boolean',
        'use_mxedge?': 'boolean',
      }),
      'modified_time?': type('number'),
      'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
        '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
      ),
      'mxcluster_ids?': type('string.uuid[]').describe(
        'list of mxclusters to deploy this tunnel to',
      ),
      'name?': type('string | null'),
      'protocol?': type("'udp' | 'ip'"),
      'site_id?': type('string.uuid'),
      'vlan_ids?': type('number.integer[]').describe('list of vlan_ids that will be used'),
    }),
  )
  .output(MxtunnelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdMxtunnelsMxtunnelId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/mxtunnels/{mxtunnel_id}',
    tags: ['Orgs MxTunnels'],
    summary: 'getOrgMxTunnel',
    description: 'Get Org MxTunnel Details',
  })
  .input(type({ org_id: type('string.uuid'), mxtunnel_id: type('string.uuid') }))
  .output(MxtunnelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdMxtunnelsMxtunnelId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/mxtunnels/{mxtunnel_id}',
    tags: ['Orgs MxTunnels'],
    summary: 'updateOrgMxTunnel',
    description: 'Update Org MxTunnel',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      mxtunnel_id: type('string.uuid'),
      'anchor_mxtunnel_ids?': type('string.uuid[]').describe(
        'list of anchor mxtunnels used for forming edge to edge tunnels',
      ),
      'auto_preemption?': type({
        'day_of_week?': "'any' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'",
        'enabled?': type('boolean').describe('whether auto preemption should happen'),
        'time_of_day?': type('string').describe(
          'any / HH:MM (24-hour format). Preemption will happen within 15 mins of this time',
        ),
      }),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'hello_interval?': type('number.integer >= 1 & number.integer <= 300 | null').describe(
        'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by `hello_retries`.',
      ),
      'hello_retries?': type('number.integer >= 2 & number.integer <= 30 | null'),
      'id?': type('string.uuid'),
      'ipsec?': type({
        'dns_servers?': 'string[] | null',
        'dns_suffix?': 'string[]',
        'enabled?': 'boolean',
        'extra_routes?': type(type({ 'dest?': 'string', 'next_hop?': 'string.ip.v4' })).array(),
        'split_tunnel?': 'boolean',
        'use_mxedge?': 'boolean',
      }),
      'modified_time?': type('number'),
      'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
        '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
      ),
      'mxcluster_ids?': type('string.uuid[]').describe(
        'list of mxclusters to deploy this tunnel to',
      ),
      'name?': type('string | null'),
      'protocol?': type("'udp' | 'ip'"),
      'site_id?': type('string.uuid'),
      'vlan_ids?': type('number.integer[]').describe('list of vlan_ids that will be used'),
    }),
  )
  .output(MxtunnelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdMxtunnelsMxtunnelId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/mxtunnels/{mxtunnel_id}',
    tags: ['Orgs MxTunnels'],
    summary: 'deleteOrgMxTunnel',
    description: 'Delete Org MxTunnel',
  })
  .input(type({ org_id: type('string.uuid'), mxtunnel_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdNacrules = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/nacrules',
    tags: ['Orgs NAC'],
    summary: 'getOrgNacRules',
    description: 'get Org NAC Rules',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(NacRuleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdNacrules = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/nacrules',
    tags: ['Orgs NAC'],
    summary: 'createOrgNacRule',
    description: 'create Org NAC Rule',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      action: type("'allow' | 'block'"),
      'apply_tags?': type('string[]').describe('all optional, this goes into Access-Accept'),
      'created_time?': type('number.integer'),
      'enabled?': type('boolean').describe('enabled or not'),
      'id?': type('string.uuid').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'matching?': NacRuleMatchingSchema,
      'modified_time?': type('number.integer'),
      name: type('string'),
      'not_matching?': NacRuleMatchingSchema,
      'order?': type('number').describe(
        'the order of the rule, lower value implies higher priority',
      ),
    }),
  )
  .output(NacRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdNacrulesNacruleId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/nacrules/{nacrule_id}',
    tags: ['Orgs NAC'],
    summary: 'getOrgNacRule',
    description: 'Get Org NAC Rule',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid'), nacrule_id: type('string.uuid') }))
  .output(NacRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdNacrulesNacruleId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/nacrules/{nacrule_id}',
    tags: ['Orgs NAC'],
    summary: 'updateOrgNacRule',
    description: 'Update Org NAC Rule',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      nacrule_id: type('string.uuid'),
      action: type("'allow' | 'block'"),
      'apply_tags?': type('string[]').describe('all optional, this goes into Access-Accept'),
      'created_time?': type('number.integer'),
      'enabled?': type('boolean').describe('enabled or not'),
      'id?': type('string.uuid').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'matching?': NacRuleMatchingSchema,
      'modified_time?': type('number.integer'),
      name: type('string'),
      'not_matching?': NacRuleMatchingSchema,
      'order?': type('number').describe(
        'the order of the rule, lower value implies higher priority',
      ),
    }),
  )
  .output(NacRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdNacrulesNacruleId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/nacrules/{nacrule_id}',
    tags: ['Orgs NAC'],
    summary: 'deleteOrgNacRule',
    description: 'Delete Org NAC Rule',
  })
  .input(type({ org_id: type('string.uuid'), nacrule_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdNactags = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/nactags',
    tags: ['Orgs NAC'],
    summary: 'getOrgNacTags',
    description: 'Get Org NAC Tags',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(NacTagSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdNactags = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/nactags',
    tags: ['Orgs NAC'],
    summary: 'createOrgNacTag',
    description: 'Create Org NAC Tag',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number'),
      'gbp_tag?': type('number.integer').describe('if `type`==`gbp_tag`'),
      'id?': type('string.uuid'),
      'match?': type(
        "'vendor' | 'idp_role' | 'cert_cn' | 'cert_sub' | 'cert_serial' | 'cert_issuer' | 'cert_san' | 'realm' | 'user_name' | 'ssid' | 'client_mac'",
      ).describe('if `type`==`match`'),
      'modified_time?': type('number'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'radius_group?': type('string').describe('if `type`==`radius_group`'),
      type: type("'match' | 'radius_group' | 'vlan' | 'gbp_tag'"),
      'values?': type('string[]').describe('if `type`==`match`'),
      'vlan?': type('string').describe('if `type`==`vlan`'),
    }),
  )
  .output(NacTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdNactagsNactagId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/nactags/{nactag_id}',
    tags: ['Orgs NAC'],
    summary: 'getOrgNacTag',
    description: 'Get Org NAC Tag',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid'), nactag_id: type('string.uuid') }))
  .output(NacTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdNactagsNactagId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/nactags/{nactag_id}',
    tags: ['Orgs NAC'],
    summary: 'updateOrgNacTag',
    description: 'Update Org NAC Tag ',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      nactag_id: type('string.uuid'),
      'created_time?': type('number'),
      'gbp_tag?': type('number.integer').describe('if `type`==`gbp_tag`'),
      'id?': type('string.uuid'),
      'match?': type(
        "'vendor' | 'idp_role' | 'cert_cn' | 'cert_sub' | 'cert_serial' | 'cert_issuer' | 'cert_san' | 'realm' | 'user_name' | 'ssid' | 'client_mac'",
      ).describe('if `type`==`match`'),
      'modified_time?': type('number'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'radius_group?': type('string').describe('if `type`==`radius_group`'),
      type: type("'match' | 'radius_group' | 'vlan' | 'gbp_tag'"),
      'values?': type('string[]').describe('if `type`==`match`'),
      'vlan?': type('string').describe('if `type`==`vlan`'),
    }),
  )
  .output(NacTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdNactagsNactagId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/nactags/{nactag_id}',
    tags: ['Orgs NAC'],
    summary: 'DeleteOrgNacTag',
    description: 'Delete Org NAC Tag',
  })
  .input(type({ org_id: type('string.uuid'), nactag_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdNetworks = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/networks',
    tags: ['Orgs Networks'],
    summary: 'getOrgNetworks',
    description: 'Get Organization Networks',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(NetworkSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdNetworks = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/networks',
    tags: ['Orgs Networks'],
    summary: 'createOrgNetwork',
    description: 'Create Organization Network',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number'),
      'disallow_mist_services?': type('boolean').describe(
        'whether to disallow Mist Devices in the network',
      ),
      'gateway?': type('string.ip.v4'),
      'hosts?': type({ '[string]': type({ 'external_ips?': 'string', 'ips?': 'string' }) }),
      'id?': type('string.uuid'),
      'internal_access?': type({ 'enabled?': 'boolean' }),
      'internet_access?': type({
        'create_simple_service_policy?': 'boolean',
        'destination_nat?': type({
          '[string]': type({ 'internal_ip?': 'string', 'name?': 'string', 'port?': 'string' }),
        }).describe(
          'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
        ),
        'enabled?': 'boolean',
        'restricted?': type('boolean').describe(
          'by default, all access is allowed, to only allow certain traffic, make `restricted`=`true` and define service_policies',
        ),
        'static_nat?': type({
          '[string]': type({ 'internal_ip?': 'string', 'name?': 'string' }),
        }).describe(
          'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
        ),
      }).describe('whether this network has direct internet access'),
      'isolation?': type('boolean').describe(
        'whether to allow clients in the network to talk to each other',
      ),
      'modified_time?': type('number'),
      'name?': type('string'),
      'subnet?': type('string'),
      'tenants?': type({ '[string]': type({ 'addresses?': 'string' }) }),
      'vlan_id?': type('number.integer'),
      'vpn_access?': type({
        '[string]': type({
          'allow_ping?': type('boolean').describe(
            'whether to allow ping from vpn into this routed network',
          ),
          'destination_nat?': type({
            '[string]': type({ 'name?': 'string', 'port?': 'string', 'to?': 'string' }),
          }).describe(
            'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
          ),
          'nat_pool?': type('string').describe(
            'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
          ),
          'routed?': type('boolean').describe('whether this network is routable'),
          'source_nat?': type({
            'exteral_ip?': type('string').describe(
              "when `nat_pool` is used with {{VARS}} in bigger deployments with lots of spokes for source_nat and static_nat to work, we need the summarized subnet to set up Hub's policy correctly",
            ),
          }).describe(
            'if `routed`==`false` (usually at Spoke), but some hosts needs to be reachable from Hub',
          ),
          'static_nat?': type({
            '[string]': type({ 'name?': 'string', 'to?': 'string' }),
          }).describe(
            'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
          ),
          'summarized_nat_pool?': 'string',
        }),
      }).describe('whether this network can be accessed from vpn'),
    }),
  )
  .output(NetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdNetworksNetworkId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/networks/{network_id}',
    tags: ['Orgs Gateway Templates'],
    summary: 'getOrgNetwork',
    description: 'Get Organization Network Details',
  })
  .input(type({ org_id: type('string.uuid'), network_id: type('string.uuid') }))
  .output(NetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdNetworksNetworkId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/networks/{network_id}',
    tags: ['Orgs Networks'],
    summary: 'updateOrgNetwork',
    description: 'Update Organization Network',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      network_id: type('string.uuid'),
      'created_time?': type('number'),
      'disallow_mist_services?': type('boolean').describe(
        'whether to disallow Mist Devices in the network',
      ),
      'gateway?': type('string.ip.v4'),
      'hosts?': type({ '[string]': type({ 'external_ips?': 'string', 'ips?': 'string' }) }),
      'id?': type('string.uuid'),
      'internal_access?': type({ 'enabled?': 'boolean' }),
      'internet_access?': type({
        'create_simple_service_policy?': 'boolean',
        'destination_nat?': type({
          '[string]': type({ 'internal_ip?': 'string', 'name?': 'string', 'port?': 'string' }),
        }).describe(
          'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
        ),
        'enabled?': 'boolean',
        'restricted?': type('boolean').describe(
          'by default, all access is allowed, to only allow certain traffic, make `restricted`=`true` and define service_policies',
        ),
        'static_nat?': type({
          '[string]': type({ 'internal_ip?': 'string', 'name?': 'string' }),
        }).describe(
          'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
        ),
      }).describe('whether this network has direct internet access'),
      'isolation?': type('boolean').describe(
        'whether to allow clients in the network to talk to each other',
      ),
      'modified_time?': type('number'),
      'name?': type('string'),
      'subnet?': type('string'),
      'tenants?': type({ '[string]': type({ 'addresses?': 'string' }) }),
      'vlan_id?': type('number.integer'),
      'vpn_access?': type({
        '[string]': type({
          'allow_ping?': type('boolean').describe(
            'whether to allow ping from vpn into this routed network',
          ),
          'destination_nat?': type({
            '[string]': type({ 'name?': 'string', 'port?': 'string', 'to?': 'string' }),
          }).describe(
            'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
          ),
          'nat_pool?': type('string').describe(
            'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
          ),
          'routed?': type('boolean').describe('whether this network is routable'),
          'source_nat?': type({
            'exteral_ip?': type('string').describe(
              "when `nat_pool` is used with {{VARS}} in bigger deployments with lots of spokes for source_nat and static_nat to work, we need the summarized subnet to set up Hub's policy correctly",
            ),
          }).describe(
            'if `routed`==`false` (usually at Spoke), but some hosts needs to be reachable from Hub',
          ),
          'static_nat?': type({
            '[string]': type({ 'name?': 'string', 'to?': 'string' }),
          }).describe(
            'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
          ),
          'summarized_nat_pool?': 'string',
        }),
      }).describe('whether this network can be accessed from vpn'),
    }),
  )
  .output(NetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdNetworksNetworkId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/networks/{network_id}',
    tags: ['Orgs Networks'],
    summary: 'deleteOrgNetwork',
    description: 'Delete Organization Network',
  })
  .input(type({ org_id: type('string.uuid'), network_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdNetworktemplates = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/networktemplates',
    tags: ['Orgs Network Templates'],
    summary: 'getOrgNetworkTemplates',
    description: 'Get Org Network Templates',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(NetworktemplateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdNetworktemplates = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/networktemplates',
    tags: ['Orgs Network Templates'],
    summary: 'createOrgNetworkTemplate',
    description: 'Update Org Network Templates',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'additional_config_cmds?': type('string[]'),
      'created_time?': type('number'),
      'dhcp_snooping?': JunosDhcpSnoopingSchema,
      'dns_servers?': type('string[]'),
      'dns_suffix?': type('string[]'),
      'extra_routes?': type({
        '[string]': type({ 'via?': type('string').describe('Next-hop address') }).describe(
          'Property key is the destination CIDR or network name',
        ),
      }),
      'group_tags?': type({}),
      'id?': type('string.uuid'),
      'mist_nac?': type({ 'enabled?': 'boolean', 'network?': 'string' }).describe(
        'enable mist_nac to use radsec',
      ),
      'modified_time?': type('number'),
      'name?': type('string'),
      'networks?': type({
        '[string]': type({ 'subnet?': 'string', 'vlan_id?': 'number.integer' }),
      }).describe('The property key is network name'),
      'ntp_servers?': type('string[]'),
      'port_usages?': type({ 'dynamic?': JunosPortUsagesDynamicSchema })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) => ['dynamic'].includes(key) || JunosPortUsagesSchema.allows(value),
          ),
        )
        .describe('The property key is the port profile name'),
      'radius_config?': JunosRadiusConfigSchema,
      'remote_syslog?': RemoteSyslogSchema,
      'snmp_config?': JunosSnmpConfigSchema,
      'switch_matching?': TemplateSwitchMatchingSchema,
      'switch_mgmt?': type({
        'config_revert?': 'number.integer',
        'protect_re?': type({ 'enabled?': 'boolean' }),
        'root_password?': 'string',
        'tacacs?': type({
          'acct_servers?': type(
            type({
              'host?': 'string',
              'port?': 'string',
              'secret?': 'string',
              'timeout?': 'number.integer',
            }),
          ).array(),
          'enabled?': 'boolean',
          'network?': 'string',
          'tacplus_servers?': type(
            type({
              'host?': 'string',
              'port?': 'string',
              'secret?': 'string',
              'timeout?': 'number.integer',
            }),
          ).array(),
        }),
      }),
      'vrf_config?': type({ 'enabled?': 'boolean' }),
      'vrf_instances?': type({
        '[string]': type({
          'extra_routes?': type({
            '[string]': type({ 'via?': type('string').describe('Next-hop address') }),
          }).describe('Property key is the destination CIDR (e.g. "10.0.0.0/8")'),
          'networks?': 'string[]',
        }),
      }).describe('Property key is the VRF name'),
    }),
  )
  .output(NetworktemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdNetworktemplatesNetworktemplateId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/networktemplates/{networktemplate_id}',
    tags: ['Orgs Network Templates'],
    summary: 'getOrgNetworkTemplate',
    description: 'Get Org Network Templates Details',
  })
  .input(type({ org_id: type('string.uuid'), networktemplate_id: type('string.uuid') }))
  .output(NetworktemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdNetworktemplatesNetworktemplateId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/networktemplates/{networktemplate_id}',
    tags: ['Orgs Network Templates'],
    summary: 'updateOrgNetworkTemplates',
    description: 'Update Org Network Template',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      networktemplate_id: type('string.uuid'),
      'additional_config_cmds?': type('string[]'),
      'created_time?': type('number'),
      'dhcp_snooping?': JunosDhcpSnoopingSchema,
      'dns_servers?': type('string[]'),
      'dns_suffix?': type('string[]'),
      'extra_routes?': type({
        '[string]': type({ 'via?': type('string').describe('Next-hop address') }).describe(
          'Property key is the destination CIDR or network name',
        ),
      }),
      'group_tags?': type({}),
      'id?': type('string.uuid'),
      'mist_nac?': type({ 'enabled?': 'boolean', 'network?': 'string' }).describe(
        'enable mist_nac to use radsec',
      ),
      'modified_time?': type('number'),
      'name?': type('string'),
      'networks?': type({
        '[string]': type({ 'subnet?': 'string', 'vlan_id?': 'number.integer' }),
      }).describe('The property key is network name'),
      'ntp_servers?': type('string[]'),
      'port_usages?': type({ 'dynamic?': JunosPortUsagesDynamicSchema })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) => ['dynamic'].includes(key) || JunosPortUsagesSchema.allows(value),
          ),
        )
        .describe('The property key is the port profile name'),
      'radius_config?': JunosRadiusConfigSchema,
      'remote_syslog?': RemoteSyslogSchema,
      'snmp_config?': JunosSnmpConfigSchema,
      'switch_matching?': TemplateSwitchMatchingSchema,
      'switch_mgmt?': type({
        'config_revert?': 'number.integer',
        'protect_re?': type({ 'enabled?': 'boolean' }),
        'root_password?': 'string',
        'tacacs?': type({
          'acct_servers?': type(
            type({
              'host?': 'string',
              'port?': 'string',
              'secret?': 'string',
              'timeout?': 'number.integer',
            }),
          ).array(),
          'enabled?': 'boolean',
          'network?': 'string',
          'tacplus_servers?': type(
            type({
              'host?': 'string',
              'port?': 'string',
              'secret?': 'string',
              'timeout?': 'number.integer',
            }),
          ).array(),
        }),
      }),
      'vrf_config?': type({ 'enabled?': 'boolean' }),
      'vrf_instances?': type({
        '[string]': type({
          'extra_routes?': type({
            '[string]': type({ 'via?': type('string').describe('Next-hop address') }),
          }).describe('Property key is the destination CIDR (e.g. "10.0.0.0/8")'),
          'networks?': 'string[]',
        }),
      }).describe('Property key is the VRF name'),
    }),
  )
  .output(NetworktemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdNetworktemplatesNetworktemplateId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/networktemplates/{networktemplate_id}',
    tags: ['Orgs Network Templates'],
    summary: 'deleteOrgNetworkTemplate',
    description: 'Delete Org Network Template',
  })
  .input(type({ org_id: type('string.uuid'), networktemplate_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdOcdevicesOutboundSshCmd = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/ocdevices/outbound_ssh_cmd',
    tags: ['Orgs Devices'],
    summary: 'getOrgJuniperDevicesCommand',
    description:
      'Get Org Juniper Devices command\n\nJuniper devices can be managed/adopted by Mist. Currently outbound-ssh + netconf is used.\nA few lines of CLI commands are generated per-Org, allowing the Juniper devices to phone home to Mist.',
  })
  .input(type({ org_id: type('string.uuid'), 'site_id?': type('string') }))
  .output(type({ cmd: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdOtherdevices = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/otherdevices',
    tags: ['Orgs Devices Others'],
    summary: 'getOrgOtherDevices',
    description: 'Get Org other devices (3rd party devices)',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'vendor?': type('string'),
      'mac?': type('string'),
      'serial?': type('string'),
      'model?': type('string'),
      'name?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(DeviceOtherSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdOtherdevices = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/otherdevices',
    tags: ['Orgs Devices Others'],
    summary: 'updateOrgOtherDevices',
    description:
      'If the Site / Device cannot be identified, a manual association can be made. Either a site_id or a device_mac needs to be provided.',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'device_mac?': type('string'),
      'macs?': type('string[]'),
      'site_id?': type('string').describe('Either a site_id OR a device_mac must be provided'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdOtherdevicesDeviceMac = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/otherdevices/{device_mac}',
    tags: ['Orgs Devices Others'],
    summary: 'getOrgOtherDevice',
    description: 'Get Org other device (3rd party device)',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid'), device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
  .output(DeviceOtherSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdOtherdevicesDeviceMac = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/otherdevices/{device_mac}',
    tags: ['Orgs Devices Others'],
    summary: 'updateOrgOtherDevice',
    description: 'If the Site / Device cannot be identified, a manual association can be made',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      'site_id?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdOtherdevicesDeviceMac = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/otherdevices/{device_mac}',
    tags: ['Orgs Devices Others'],
    summary: 'deleteOrgOtherDevice',
    description: 'Delete OtherDevice',
  })
  .input(type({ org_id: type('string.uuid'), device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdPmaDashboards = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/pma/dashboards',
    tags: ['Orgs Premium Analytics'],
    summary: 'getOrgPmaDashboards',
    description: 'This all the premium analytics dashboards for this Org',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(type({ 'name?': 'string', 'url?': 'string' })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdPskportals = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/pskportals',
    tags: ['Orgs Psk Portals'],
    summary: 'getOrgPskPortals',
    description:
      'get Org Psk Portals\n\nPSK Self-Service Portals are for \n1. **WIFI users** who want to connect to a WLAN with personal PSK, they’re told to connect to a URL\nwhere they can login (likely through company’s SSO) and get the WIFI Name / Passphrase - required input fields name, email so we can generate PSK \n2. **PSK Admins** (they don’t have access to normal Network Admin Portal)',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(PskPortalSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdPskportals = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/pskportals',
    tags: ['Orgs Psk Portals'],
    summary: 'createOrgPskPortal',
    description: 'Create Org Psk Portal',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'auth?': type("'sso' | 'sponsor'").describe('Note: `sponsor` not yet available'),
      'bg_image_url?': type('string'),
      'cleanup_psk?': type('boolean').describe(
        'used to cleanup exited psk when portal delete or ssid changed',
      ),
      'created_time?': type('number.integer'),
      'expire_time?': type('number.integer').describe('unit min'),
      'expiry_notification_time?': type('number.integer').describe(
        'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
      ),
      'hide_psks_created_by_other_admins?': type('boolean').describe('only if `type`==`admin`'),
      'id?': type('string'),
      'max_usage?': type('number.integer').describe('`max_usage`==`0` means unlimited'),
      'modified_time?': type('number.integer'),
      name: type('string'),
      'notify_expiry?': type('boolean').describe(
        'If set to true, reminder notification will be sent when psk is about to expire',
      ),
      'notify_on_create_or_edit?': type('boolean'),
      'passphrase_rules?': type({
        'alphaberts_enabled?': 'boolean',
        'length?': 'number.integer >= 8 & number.integer <= 63',
        'max_length?': type('number.integer >= 8 & number.integer <= 63').describe(
          'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
        ),
        'min_length?': type('number.integer >= 8 & number.integer <= 63').describe(
          'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
        ),
        'numerics_enabled?': 'boolean',
        'symbols?': 'string',
        'symbols_enabled?': 'boolean',
      }),
      'required_fields?': type('string[]').describe(
        'what information to ask for (email is required by default)',
      ),
      'role?': type('string'),
      ssid: type('string').describe('intended SSID'),
      'sso?': type({
        'allowed_roles?': type('string[]').describe(
          '// allowed roles for accessing psk portal, if none, any role is permitted',
        ),
        'idp_cert?': 'string',
        'idp_sign_algo?': 'string',
        'idp_sso_url?': 'string',
        'issuer?': 'string',
        'nameid_format?': 'string',
        'role_mapping?': type({ '[string]': 'string' }).describe(
          'Property key is the role name, property value is the SSO Attribute',
        ),
        'use_sso_role_for_psk_role?': type('boolean').describe(
          'if enabled, the `role` above will be ignored',
        ),
      }).describe('if `auth`==`sso`'),
      'template_url?': type('string').describe('UI customization'),
      'thumbnail_url?': type('string'),
      'type?': type("'byod' | 'admin'").describe('for personal psk portal'),
      'vlan_id?': type('number.integer'),
    }),
  )
  .output(PskPortalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdPskportalsPskportalId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/pskportals/{pskportal_id}',
    tags: ['Orgs Psk Portals'],
    summary: 'getOrgPskPortal',
    description: 'get Org Psk Portal Details',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid'), pskportal_id: type('string.uuid') }))
  .output(PskPortalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdPskportalsPskportalId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/pskportals/{pskportal_id}',
    tags: ['Orgs Psk Portals'],
    summary: 'updateOrgPskPortal',
    description: 'update Org Psk Portal',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      pskportal_id: type('string.uuid'),
      'auth?': type("'sso' | 'sponsor'").describe('Note: `sponsor` not yet available'),
      'bg_image_url?': type('string'),
      'cleanup_psk?': type('boolean').describe(
        'used to cleanup exited psk when portal delete or ssid changed',
      ),
      'created_time?': type('number.integer'),
      'expire_time?': type('number.integer').describe('unit min'),
      'expiry_notification_time?': type('number.integer').describe(
        'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
      ),
      'hide_psks_created_by_other_admins?': type('boolean').describe('only if `type`==`admin`'),
      'id?': type('string'),
      'max_usage?': type('number.integer').describe('`max_usage`==`0` means unlimited'),
      'modified_time?': type('number.integer'),
      name: type('string'),
      'notify_expiry?': type('boolean').describe(
        'If set to true, reminder notification will be sent when psk is about to expire',
      ),
      'notify_on_create_or_edit?': type('boolean'),
      'passphrase_rules?': type({
        'alphaberts_enabled?': 'boolean',
        'length?': 'number.integer >= 8 & number.integer <= 63',
        'max_length?': type('number.integer >= 8 & number.integer <= 63').describe(
          'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
        ),
        'min_length?': type('number.integer >= 8 & number.integer <= 63').describe(
          'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
        ),
        'numerics_enabled?': 'boolean',
        'symbols?': 'string',
        'symbols_enabled?': 'boolean',
      }),
      'required_fields?': type('string[]').describe(
        'what information to ask for (email is required by default)',
      ),
      'role?': type('string'),
      ssid: type('string').describe('intended SSID'),
      'sso?': type({
        'allowed_roles?': type('string[]').describe(
          '// allowed roles for accessing psk portal, if none, any role is permitted',
        ),
        'idp_cert?': 'string',
        'idp_sign_algo?': 'string',
        'idp_sso_url?': 'string',
        'issuer?': 'string',
        'nameid_format?': 'string',
        'role_mapping?': type({ '[string]': 'string' }).describe(
          'Property key is the role name, property value is the SSO Attribute',
        ),
        'use_sso_role_for_psk_role?': type('boolean').describe(
          'if enabled, the `role` above will be ignored',
        ),
      }).describe('if `auth`==`sso`'),
      'template_url?': type('string').describe('UI customization'),
      'thumbnail_url?': type('string'),
      'type?': type("'byod' | 'admin'").describe('for personal psk portal'),
      'vlan_id?': type('number.integer'),
    }),
  )
  .output(PskPortalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdPskportalsPskportalId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/pskportals/{pskportal_id}',
    tags: ['Orgs Psk Portals'],
    summary: 'deleteOrgPskPortal',
    description: 'Delete Org Psk Portal',
  })
  .input(type({ org_id: type('string.uuid'), pskportal_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdPsks = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/psks',
    tags: ['Orgs Psks'],
    summary: 'getOrgPsks',
    description: 'Get Org Psks',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'name?': type('string'),
      'ssid?': type('string'),
      'role?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(PskSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdPsks = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/psks',
    tags: ['Orgs Psks'],
    summary: 'createOrgPsk',
    description: 'Create Org PSK',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'upsert?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'admin_sso_id?': type('string').describe('sso id for psk created from psk portal'),
      'created_time?': type('number'),
      'email?': type('string').describe('email to send psk expiring notifications to'),
      'expire_time?': type('number.integer | null').describe(
        'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
      ),
      'expiry_notification_time?': type('number.integer').describe(
        'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
      ),
      'id?': type('string.uuid'),
      'mac?': type('string').describe(
        'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
      ),
      'max_usage?': type('number.integer').describe(
        'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
      ),
      'modified_time?': type('number'),
      name: type('string'),
      'note?': type('string'),
      'notify_expiry?': type('boolean').describe(
        'If set to true, reminder notification will be sent when psk is about to expire',
      ),
      'notify_on_create_or_edit?': type('boolean').describe(
        'If set to true, notification will be sent when psk is created or edited',
      ),
      'old_passphrase?': type('string').describe(
        'previous passphrase of the PSK if it has been rotated',
      ),
      passphrase: type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('passphrase of the PSK (8-63 character or 64 in hex)'),
      'role?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'site_id?': type('string.uuid'),
      ssid: type('string').describe('SSID this PSK should be applicable to'),
      'usage?': type("'multi' | 'single'"),
      'vlan_id?': type('number.integer').describe('VLAN for this PSK key'),
    }),
  )
  .output(PskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdPsks = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/psks',
    tags: ['Orgs Psks'],
    summary: 'updateOrgMultiPsks',
    description: 'Update multi PSKs',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(PskSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdPsksImport = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/psks/import',
    tags: ['Orgs Psks'],
    summary: 'importOrgPsks',
    description:
      'Import PSK from CSV file or JSON\n\n## CSV File Format\n```\nPSK Import CSV File Format:\nname,ssid,passphrase,usage,vlan_id,mac,max_usage,role,expire_time,notify_expiry,expiry_notification_time,notify_on_create_or_edit,email\nCommon,warehouse,foryoureyesonly,single,35,a31425f31278,0,student,1618594236\nJustin,reception,visible,multi,1002,200,teacher,1618594236\nCommon2,ssid,1245678-xx,single,35,a31425f31278,0,student,1618594236,true,7,true,admin@test.com\n```',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(PskSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdPsksPskId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/psks/{psk_id}',
    tags: ['Orgs Psks'],
    summary: 'getOrgPsk',
    description: 'Get Org PSK Details',
  })
  .input(type({ org_id: type('string.uuid'), psk_id: type('string.uuid') }))
  .output(PskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdPsksPskId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/psks/{psk_id}',
    tags: ['Orgs Psks'],
    summary: 'updateOrgPsk',
    description: 'Update Org PSK ',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      psk_id: type('string.uuid'),
      'admin_sso_id?': type('string').describe('sso id for psk created from psk portal'),
      'created_time?': type('number'),
      'email?': type('string').describe('email to send psk expiring notifications to'),
      'expire_time?': type('number.integer | null').describe(
        'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
      ),
      'expiry_notification_time?': type('number.integer').describe(
        'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
      ),
      'id?': type('string.uuid'),
      'mac?': type('string').describe(
        'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
      ),
      'max_usage?': type('number.integer').describe(
        'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
      ),
      'modified_time?': type('number'),
      name: type('string'),
      'note?': type('string'),
      'notify_expiry?': type('boolean').describe(
        'If set to true, reminder notification will be sent when psk is about to expire',
      ),
      'notify_on_create_or_edit?': type('boolean').describe(
        'If set to true, notification will be sent when psk is created or edited',
      ),
      'old_passphrase?': type('string').describe(
        'previous passphrase of the PSK if it has been rotated',
      ),
      passphrase: type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('passphrase of the PSK (8-63 character or 64 in hex)'),
      'role?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'site_id?': type('string.uuid'),
      ssid: type('string').describe('SSID this PSK should be applicable to'),
      'usage?': type("'multi' | 'single'"),
      'vlan_id?': type('number.integer').describe('VLAN for this PSK key'),
    }),
  )
  .output(PskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdPsksPskId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/psks/{psk_id}',
    tags: ['Orgs Psks'],
    summary: 'deleteOrgPsk',
    description: 'Delete Org PSK',
  })
  .input(type({ org_id: type('string.uuid'), psk_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdPsksPskIdDeleteOldPassphrase = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/psks/{psk_id}/delete_old_passphrase',
    tags: ['Orgs Psks'],
    summary: 'deleteOrgPskOldPassphrase',
    description:
      'Delete `old_passphrase` from PSK. \nIf successful, response is same as GET, returns the PSK with `old_passphrase` removed.',
  })
  .input(type({ org_id: type('string.uuid'), psk_id: type('string.uuid') }))
  .output(PskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdRftemplates = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/rftemplates',
    tags: ['Orgs RF Templates'],
    summary: 'getOrgRfTemplates',
    description: 'Get Org RF Template',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(RftemplateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdRftemplates = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/rftemplates',
    tags: ['Orgs RF Templates'],
    summary: 'createOrgRfTemplate',
    description: 'Create Org RF Template',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'ant_gain_24?': type('number.integer'),
      'ant_gain_5?': type('number.integer'),
      'band_24?': ApRadioBandSchema,
      'band_24_usage?': type("'24' | '5' | 'auto'").describe(
        'If `band_24_usage`==`5`, by default, `band_5` properties is used, if specific channel/bandwidth/power/... If desired, use `band_5_on_24_radio`',
      ),
      'band_5?': ApRadioBandSchema,
      'band_5_on_24_radio?': ApRadioBandSchema,
      'country_code?': type('string').describe(
        'optional, country code to use. If specified, this gets applied to all sites using the RF Template',
      ),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'model_specific?': type({
        '[string]': type({ 'band_24?': ApRadioBandSchema, 'band_5?': ApRadioBandSchema }),
      }).describe(
        'overwrites for a specific model. If a band is specified, it will shadow the default. The property key is the model name (e.g. "AP63")',
      ),
      'modified_time?': type('number'),
      name: type('string').describe('The name of the RF template'),
      'scanning_enabled?': type('boolean').describe('whether scanning radio is enabled'),
      'site_id?': type('string.uuid'),
    }),
  )
  .output(RftemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdRftemplatesRftemplateId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/rftemplates/{rftemplate_id}',
    tags: ['Orgs RF Templates'],
    summary: 'getOrgRfTemplate',
    description: 'Get Org RF Template Details',
  })
  .input(type({ org_id: type('string.uuid'), rftemplate_id: type('string.uuid') }))
  .output(RftemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdRftemplatesRftemplateId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/rftemplates/{rftemplate_id}',
    tags: ['Orgs RF Templates'],
    summary: 'updateOrgRfTemplate',
    description: 'Update Org RF Template ',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      rftemplate_id: type('string.uuid'),
      'ant_gain_24?': type('number.integer'),
      'ant_gain_5?': type('number.integer'),
      'band_24?': ApRadioBandSchema,
      'band_24_usage?': type("'24' | '5' | 'auto'").describe(
        'If `band_24_usage`==`5`, by default, `band_5` properties is used, if specific channel/bandwidth/power/... If desired, use `band_5_on_24_radio`',
      ),
      'band_5?': ApRadioBandSchema,
      'band_5_on_24_radio?': ApRadioBandSchema,
      'country_code?': type('string').describe(
        'optional, country code to use. If specified, this gets applied to all sites using the RF Template',
      ),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'model_specific?': type({
        '[string]': type({ 'band_24?': ApRadioBandSchema, 'band_5?': ApRadioBandSchema }),
      }).describe(
        'overwrites for a specific model. If a band is specified, it will shadow the default. The property key is the model name (e.g. "AP63")',
      ),
      'modified_time?': type('number'),
      name: type('string').describe('The name of the RF template'),
      'scanning_enabled?': type('boolean').describe('whether scanning radio is enabled'),
      'site_id?': type('string.uuid'),
    }),
  )
  .output(RftemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdRftemplatesRftemplateId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/rftemplates/{rftemplate_id}',
    tags: ['Orgs RF Templates'],
    summary: 'deleteOrgRfTemplate',
    description: 'Delete Org RF Template',
  })
  .input(type({ org_id: type('string.uuid'), rftemplate_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdSdkclientsSdkclientId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/sdkclients/{sdkclient_id}',
    tags: ['Orgs SDK Clients'],
    summary: 'updateSdkClient',
    description: 'Update SDK Client',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      sdkclient_id: type('string.uuid'),
      'name?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSdkinvites = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/sdkinvites',
    tags: ['Orgs SDK Invites'],
    summary: 'getSdkInvites',
    description: 'Get SDK Invites',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(SdkinviteSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSdkinvites = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/sdkinvites',
    tags: ['Orgs SDK Invites'],
    summary: 'createSdkInvite',
    description: 'Create SDK Invite',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number'),
      'enabled?': type('boolean'),
      'expire_time?': type('number.integer'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string').describe('name, will show up in mobile'),
      'quota?': type('number.integer').describe('number of time this invite can be used'),
      'quota_limited?': type('boolean').describe('whether quota limiting is enabled'),
      'site_id?': type('string.uuid'),
    }),
  )
  .output(SdkinviteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSdkinvitesSdkinviteId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/sdkinvites/{sdkinvite_id}',
    tags: ['Orgs SDK Invites'],
    summary: 'getSdkInvite',
    description: 'Get SDK Invite Details',
  })
  .input(type({ org_id: type('string.uuid'), sdkinvite_id: type('string.uuid') }))
  .output(SdkinviteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdSdkinvitesSdkinviteId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/sdkinvites/{sdkinvite_id}',
    tags: ['Orgs SDK Invites'],
    summary: 'updateSdkInvite',
    description: 'Update SDK Invite',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      sdkinvite_id: type('string.uuid'),
      'created_time?': type('number'),
      'enabled?': type('boolean'),
      'expire_time?': type('number.integer'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string').describe('name, will show up in mobile'),
      'quota?': type('number.integer').describe('number of time this invite can be used'),
      'quota_limited?': type('boolean').describe('whether quota limiting is enabled'),
      'site_id?': type('string.uuid'),
    }),
  )
  .output(SdkinviteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdSdkinvitesSdkinviteId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/sdkinvites/{sdkinvite_id}',
    tags: ['Orgs SDK Invites'],
    summary: 'revokeSdkInvite',
    description: 'Revoke SDK Invite',
  })
  .input(type({ org_id: type('string.uuid'), sdkinvite_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSdkinvitesSdkinviteIdEmail = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/sdkinvites/{sdkinvite_id}/email',
    tags: ['Orgs SDK Invites'],
    summary: 'sendSdkInviteEmail',
    description: 'Send SDK Invite by Email',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      sdkinvite_id: type('string.uuid'),
      email: type('string.email'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSdkinvitesSdkinviteIdQrcode = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/sdkinvites/{sdkinvite_id}/qrcode',
    tags: ['Orgs SDK Invites'],
    summary: 'getSdkInviteQrCode',
    description: 'Revoke SDK Invite',
  })
  .input(type({ org_id: type('string.uuid'), sdkinvite_id: type('string.uuid') }))
  .output(type('File').describe('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSdkinvitesSdkinviteIdSms = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/sdkinvites/{sdkinvite_id}/sms',
    tags: ['Orgs SDK Invites'],
    summary: 'sendSdkInviteSms',
    description: 'Send SDK Invite by SMS',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      sdkinvite_id: type('string.uuid'),
      number: type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSdktemplates = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/sdktemplates',
    tags: ['Orgs SDK Templates'],
    summary: 'getSdkTemplates',
    description: 'Get SDK Templates',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(SdktemplateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSdktemplates = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/sdktemplates',
    tags: ['Orgs SDK Templates'],
    summary: 'createSdkTemplate',
    description: 'Create SDK Template',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'bg_image?': type('string'),
      'btn_flr_bgcolor?': type('string'),
      'created_time?': type('number'),
      'default?': type('boolean').describe(
        'whether this is the default template when there are multiple templates',
      ),
      'for_site?': type('boolean'),
      'header_txt?': type('string'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string').describe('name for identification purpose'),
      'search_txtcolor?': type('string'),
      'site_id?': type('string.uuid'),
      'welcome_msg?': type('string'),
    }),
  )
  .output(SdktemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSdktemplatesSdktemplateId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/sdktemplates/{sdktemplate_id}',
    tags: ['Orgs SDK Templates'],
    summary: 'getSdkTemplate',
    description: 'Get SDK Template Details',
  })
  .input(type({ org_id: type('string.uuid'), sdktemplate_id: type('string.uuid') }))
  .output(SdktemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdSdktemplatesSdktemplateId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/sdktemplates/{sdktemplate_id}',
    tags: ['Orgs SDK Templates'],
    summary: 'updateSdkTemplate',
    description: 'Update SDK Template',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      sdktemplate_id: type('string.uuid'),
      'bg_image?': type('string'),
      'btn_flr_bgcolor?': type('string'),
      'created_time?': type('number'),
      'default?': type('boolean').describe(
        'whether this is the default template when there are multiple templates',
      ),
      'for_site?': type('boolean'),
      'header_txt?': type('string'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string').describe('name for identification purpose'),
      'search_txtcolor?': type('string'),
      'site_id?': type('string.uuid'),
      'welcome_msg?': type('string'),
    }),
  )
  .output(SdktemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdSdktemplatesSdktemplateId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/sdktemplates/{sdktemplate_id}',
    tags: ['Orgs SDK Templates'],
    summary: 'deleteSdkTemplate',
    description: 'Delete SDK Template',
  })
  .input(type({ org_id: type('string.uuid'), sdktemplate_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSecpolicies = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/secpolicies',
    tags: ['Orgs SecPolicies'],
    summary: 'getOrgSecPolicies',
    description: 'Get Org Security Policies',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(SecpolicySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSecpolicies = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/secpolicies',
    tags: ['Orgs SecPolicies'],
    summary: 'createOrgSecPolicies',
    description: 'Create Org Security Policy',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'name?': type('string'),
      'site_id?': type('string.uuid'),
      'wlans?': type(type(WlanSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(SecpolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSecpoliciesSecpolicyId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/secpolicies/{secpolicy_id}',
    tags: ['Orgs SecPolicies'],
    summary: 'getOrgSecPolicy',
    description: 'Get Org Security Policy',
  })
  .input(type({ org_id: type('string.uuid'), secpolicy_id: type('string.uuid') }))
  .output(SecpolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdSecpoliciesSecpolicyId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/secpolicies/{secpolicy_id}',
    tags: ['Orgs SecPolicies'],
    summary: 'updateOrgSecPolicies',
    description: 'Update Org Security Policy',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      secpolicy_id: type('string.uuid'),
      'created_time?': type('number'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'name?': type('string'),
      'site_id?': type('string.uuid'),
      'wlans?': type(type(WlanSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(SecpolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdSecpoliciesSecpolicyId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/secpolicies/{secpolicy_id}',
    tags: ['Orgs SecPolicies'],
    summary: 'deleteOrgSecPolicy',
    description: 'Delete Org Security Policy',
  })
  .input(type({ org_id: type('string.uuid'), secpolicy_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdServicepolicies = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/servicepolicies',
    tags: ['Orgs Service Policies'],
    summary: 'getOrgServicePolicies',
    description: 'Get Org Service Policies',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(ServicePolicySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdServicepolicies = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/servicepolicies',
    tags: ['Orgs Service Policies'],
    summary: 'createOrgServicePolicy',
    description: 'Create Org Serrvice Policy',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      action: type("'allow' | 'deny'"),
      'created_time?': type('number'),
      'id?': type('string'),
      'modified_time?': type('number'),
      name: type('string'),
      services: type('string[]'),
      tenants: type('string[]'),
    }),
  )
  .output(ServicePolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdServicepoliciesServicepolicyId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/servicepolicies/{servicepolicy_id}',
    tags: ['Orgs Service Policies'],
    summary: 'getOrgServicePolicy',
    description: 'Get Org Service Policy Details',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid'), servicepolicy_id: type('string.uuid') }))
  .output(ServicePolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdServicepoliciesServicepolicyId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/servicepolicies/{servicepolicy_id}',
    tags: ['Orgs Service Policies'],
    summary: 'updateOrgServicePolicy',
    description: 'Update Org Serrvice Policy',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      servicepolicy_id: type('string.uuid'),
      action: type("'allow' | 'deny'"),
      'created_time?': type('number'),
      'id?': type('string'),
      'modified_time?': type('number'),
      name: type('string'),
      services: type('string[]'),
      tenants: type('string[]'),
    }),
  )
  .output(ServicePolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdServicepoliciesServicepolicyId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/servicepolicies/{servicepolicy_id}',
    tags: ['Orgs Service Policies'],
    summary: 'deleteOrgServicePolicy',
    description: 'Delete Org Service Policuy',
  })
  .input(type({ org_id: type('string.uuid'), servicepolicy_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdServices = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/services',
    tags: ['Orgs Services'],
    summary: 'getOrgServices',
    description: 'Get Org Services',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(ServiceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdServices = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/services',
    tags: ['Orgs Services'],
    summary: 'createOrgService',
    description: 'Create getOrgServices Service',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'addresses?': type('string[]').describe(
        'if `type`==`custom`, the subnets where the service resides (if more specific is required)',
      ),
      'app_caetgories?': type('string[]').describe(
        'list of application categories are available through /api/v1/const/app_categories',
      ),
      'apps?': type('string[]').describe(
        'when `type`==`app`, comes from `/api/v1/const/apps`\nwhen `type`==`app_categories`, comes from `/api/v1/const/app_categories`',
      ),
      'created_time?': type('number.integer'),
      'description?': type('string'),
      'dscp?': type('number.integer').describe('when `traffic_type`==`custom`'),
      'failover_policy?': type("'revertable' | 'non-revertable'"),
      'hostnames?': type('string[]').describe('if `type`==`custom`'),
      'id?': type('string.uuid'),
      'max_jitter?': type('number.integer').describe(
        'when `traffic_type`==`custom`, for uplink selection',
      ),
      'max_latency?': type('string').describe(
        'when `traffic_type`==`custom`, for uplink selection',
      ),
      'max_loss?': type('number.integer').describe(
        'when `traffic_type`==`custom`, for uplink selection',
      ),
      'modified_time?': type('number.integer'),
      'name?': type('string'),
      'sle_enabled?': type('boolean').describe('whether to enable measure SLE'),
      'specs?': type(
        type({
          'port_range?': 'number.integer',
          'protocol?': type('string').describe(
            '`https`/ `tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`.\n`protocol_number` is between 1-254',
          ),
        }),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('when `type`==`addresses` or `type`==`hostnames`'),
      'traffic_class?': type("'best_effort' | 'high' | 'medium' | 'low'").describe(
        'when `traffic_type`==`custom`',
      ),
      'traffic_type?': type('string').describe(
        "values from `/api/v1/consts/traffic_types`\n* when `type`==`apps`, we'll choose traffic_type automatically\n* when `type`==`addresses` or `type`==`hostnames`, you can provide your own settings (optional)",
      ),
      'type?': type("'app' | 'app_categories' | 'custom'"),
      'vpn_name?': type("'addresses' | 'apps' | 'local' | 'hostname'"),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdServicesServiceId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/services/{service_id}',
    tags: ['Orgs Services'],
    summary: 'getOrgService',
    description: 'Get Org Service',
  })
  .input(type({ org_id: type('string.uuid'), service_id: type('string.uuid') }))
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdServicesServiceId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/services/{service_id}',
    tags: ['Orgs Services'],
    summary: 'updateOrgService',
    description: 'update Org Service',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      service_id: type('string.uuid'),
      'addresses?': type('string[]').describe(
        'if `type`==`custom`, the subnets where the service resides (if more specific is required)',
      ),
      'app_caetgories?': type('string[]').describe(
        'list of application categories are available through /api/v1/const/app_categories',
      ),
      'apps?': type('string[]').describe(
        'when `type`==`app`, comes from `/api/v1/const/apps`\nwhen `type`==`app_categories`, comes from `/api/v1/const/app_categories`',
      ),
      'created_time?': type('number.integer'),
      'description?': type('string'),
      'dscp?': type('number.integer').describe('when `traffic_type`==`custom`'),
      'failover_policy?': type("'revertable' | 'non-revertable'"),
      'hostnames?': type('string[]').describe('if `type`==`custom`'),
      'id?': type('string.uuid'),
      'max_jitter?': type('number.integer').describe(
        'when `traffic_type`==`custom`, for uplink selection',
      ),
      'max_latency?': type('string').describe(
        'when `traffic_type`==`custom`, for uplink selection',
      ),
      'max_loss?': type('number.integer').describe(
        'when `traffic_type`==`custom`, for uplink selection',
      ),
      'modified_time?': type('number.integer'),
      'name?': type('string'),
      'sle_enabled?': type('boolean').describe('whether to enable measure SLE'),
      'specs?': type(
        type({
          'port_range?': 'number.integer',
          'protocol?': type('string').describe(
            '`https`/ `tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`.\n`protocol_number` is between 1-254',
          ),
        }),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('when `type`==`addresses` or `type`==`hostnames`'),
      'traffic_class?': type("'best_effort' | 'high' | 'medium' | 'low'").describe(
        'when `traffic_type`==`custom`',
      ),
      'traffic_type?': type('string').describe(
        "values from `/api/v1/consts/traffic_types`\n* when `type`==`apps`, we'll choose traffic_type automatically\n* when `type`==`addresses` or `type`==`hostnames`, you can provide your own settings (optional)",
      ),
      'type?': type("'app' | 'app_categories' | 'custom'"),
      'vpn_name?': type("'addresses' | 'apps' | 'local' | 'hostname'"),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdServicesServiceId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/services/{service_id}',
    tags: ['Orgs Services'],
    summary: 'deleteOrgService',
    description: 'deleteOrgService',
  })
  .input(type({ org_id: type('string.uuid'), service_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSetting = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/setting',
    tags: ['Orgs Setting'],
    summary: 'getOrgSettings',
    description: 'Get Org Settings',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(OrgSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdSetting = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/setting',
    tags: ['Orgs Setting'],
    summary: 'updateOrgSettings',
    description: 'Update Org Settings',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'auto_device_naming?': type({
        'enable?': 'boolean',
        'rules?': type(type(OrgAutoRulesSchema).array()).or('null'),
      }),
      'auto_deviceprofile_assignment?': type({
        'enable?': 'boolean',
        'rules?': type(type(OrgAutoRulesSchema).array()).or('null'),
      }),
      'auto_site_assignment?': type({
        'enable?': 'boolean',
        'rules?': type(type(OrgAutoRulesSchema).array()).or('null'),
      }),
      'blacklist_url?': type('string'),
      'cacerts?': type('string[]').describe('list of PEM-encoded ca certs'),
      'celona?': type({ 'api_key?': 'string', 'api_prefix?': 'string' }),
      'cloudshark?': type({
        'apitoken?': 'string',
        'url?': type('string').describe('if using CS Enteprise'),
      }),
      'cradlepoint?': type({
        'cp_api_id?': 'string',
        'cp_api_key?': 'string',
        'ecm_api_id?': 'string',
        'ecm_api_key?': 'string',
      }),
      'created_time?': type('number'),
      'device_cert?': type({ 'cert?': 'string', 'key?': 'string' }).describe(
        'common device cert, optional',
      ),
      'device_updown_threshold?': type('number.integer >= 0 & number.integer <= 30').describe(
        'enable threshold-based device down delivery via \n1) device-updowns webhooks topic, \n2) Mist Alert Framework; e.g. send AP/SW/GW down event only if AP/SW/GW Up is not seen within the threshold in minutes; 0 - 240, default is 0 (trigger immediate)',
      ),
      'disable_pcap?': type('boolean').describe(
        'whether to disallow Mist to analyze pcap files (this is required for marvis pcap)',
      ),
      'for_site?': type('boolean'),
      'gateway_mgmt?': type({
        'app_probing?': type({
          'apps?': type('string[]').describe('app-keys from /api/v1/const/applications'),
        }),
        'app_usage?': 'boolean',
        'tacacs?': TacacsSchema,
      }),
      'id?': type('string.uuid'),
      'installer?': type({
        'allow_all_devices?': 'boolean',
        'allow_all_sites?': 'boolean',
        'extra_site_ids?': 'string.uuid[]',
        'grace_period?': 'number',
      }),
      'juniper?': type({
        'accounts?': type(type({ 'linked_by?': 'string', 'name?': 'string' })).array(),
        'customer_name?': 'string',
        'linked?': 'boolean',
      }),
      'mgmt?': type({
        'mxtunnel_ids?': type('string.uuid[]').describe('list of Mist Tunnels'),
        'use_mxtunnel?': type('boolean').describe(
          'whether to use Mist Tunnel for mgmt connectivity,  this takes precedence over use_wxtunnel',
        ),
        'use_wxtunnel?': type('boolean').describe('whether to use wxtunnel for mgmt connectivity'),
      }).describe('management-related properties'),
      'mist_nac?': type({
        'cacerts?': type('string').describe('the CA certs we use to verify client certs'),
        'default_idp_id?': type('string').describe(
          'use this IDP when no explicit realm present in the incoming username/CN OR when no IDP is explicitly mapped to the incoming realm.',
        ),
        'idps?': type(
          type({
            'id?': 'string',
            'realm?': type('string[]').describe(
              'which realm should trigger this IDP.\nwe extract user realm from\n1. Username-AVP (`mist.com` from john@mist.com)\n2. Cert CN ',
            ),
          }),
        ).array(),
        'server_cert?': type({ 'cert?': 'string', 'key?': 'string' }).describe(
          'radius server cert to be presented in EAP TLS',
        ),
      }),
      'modified_time?': type('number'),
      'msp_id?': type('string.uuid'),
      'mxedge_mgmt?': MxedgeMgmtSchema,
      'password_policy?': type({
        'enabled?': type('boolean').describe('whether the policy is enabled'),
        'freshness?': type('number.integer').describe(
          'days, required if password policy is enabled',
        ),
        'min_length?': type('number.integer').describe('required password length'),
        'requires_special_char?': type('boolean').describe('whether to require special character'),
        'requires_two_factor_auth?': type('boolean').describe('whether to require two-factor auth'),
      }).describe('password policy'),
      'pcap?': type({
        'bucket?': 'string',
        'max_pkt_len?': type('number.integer <= 128').describe(
          'max_len of non-management packets to capture',
        ),
      }),
      'pcap_bucket_verified?': type('boolean'),
      'remote_syslog?': RemoteSyslogSchema,
      'security?': type({
        'disable_local_ssh?': type('boolean').describe(
          'whether to disable local SSH (by default, local SSH is enabled with allow_mist in Org is enabled',
        ),
        'fips_zeroize_password?': type('string').describe(
          'password required to zeroize devices (FIPS) on site level',
        ),
        'limit_ssh_access?': type('boolean').describe(
          'whether to allow certain SSH keys to SSH into the AP (see Site:Setting)',
        ),
      }),
      'simple_alert?': SimpleAlertSchema,
      'site_id?': type('string.uuid'),
      'switch_mgmt?': type({
        'ap_affinity_threshold?': type('number.integer').describe(
          'If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
        ),
      }),
      'tags?': type('string[]').describe('list of tags'),
      'ui_idle_timeout?': type('number.integer >= 0 & number.integer <= 480').describe(
        'automatically logout the user when UI session is inactive. `0` means disabled',
      ),
      'vpn_options?': type({ 'as_base?': 'number.integer >= 1 & number.integer <= 4294967295' }),
    }),
  )
  .output(OrgSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSettingBlacklist = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/setting/blacklist',
    tags: ['Orgs Setting'],
    summary: 'createOrgClientsBlocklist',
    description:
      'Create Org Blacklist Client List. \n\nIf there is already a blacklist, this API will replace it with the new one. \n\nMax number of blacklist clients is 1000. \n\nRetrieve the current blacklisted clients from `blacklist_url` under Org:Setting\n',
  })
  .input(type({ org_id: type('string.uuid'), macs: type('string[]') }))
  .output(type({ 'macs?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdSettingBlacklist = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/setting/blacklist',
    tags: ['Orgs Setting'],
    summary: 'deleteOrgClientsBlocklist',
    description: 'Delete Org Blacklist Station Clients',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSettingCradlepointSetup = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/setting/cradlepoint/setup',
    tags: ['Orgs Devices Others'],
    summary: 'setupOrgCradlepointConnectionToMist',
    description: 'This sets up cradlepoint webhooks to send events to Mist',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'cp_api_id?': type('string'),
      'cp_api_key?': type('string'),
      'ecm_api_id?': type('string'),
      'ecm_api_key?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSettingCradlepointSync = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/setting/cradlepoint/sync',
    tags: ['Orgs Devices Others'],
    summary: 'syncOrgCradlepointRouters',
    description:
      'This syncs cradlepoint devices with Mist. We’ll also attempt to use the LLDP data from cradlepoint to identify the linkage against Mist Site / Device',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSettingJuniperLinkAccounts = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/setting/juniper/link_accounts',
    tags: ['Orgs'],
    summary: 'linkOrgToJuniperJuniperAccount',
    description: 'Link Juniper Accounts',
    successDescription: 'account linked',
  })
  .input(
    type({ org_id: type('string.uuid'), 'password?': type('string'), 'username?': type('string') }),
  )
  .output(type({ 'account?': type({ 'linked_by?': 'string', 'name?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdSettingJuniperLinkedAccount = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/setting/juniper/linked_account',
    tags: ['Orgs'],
    summary: 'unlinkOrgFromJuniperCustomerId',
    description: 'Unlink Juniper Customer ID',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      account_name: type('string'),
      'linked_by?': type('string').describe('required only if there are duplicate account_names'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSettingPcapBucketSetup = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/setting/pcap_bucket/setup',
    tags: ['Orgs Setting'],
    summary: 'setOrgCustomBucket',
    description:
      'Provide Customer Bucket Name\n\nSetting up Custom PCAP Bucket Involves the following:\n* provide the bucket name\n* we’ll attempt to write a file MIST_TOKEN\n* you have to verify the ownership of the bucket by providing the content of the MIST_TOKEN',
  })
  .input(type({ org_id: type('string.uuid'), bucket: type('string') }))
  .output(type({ 'bucket?': 'string', 'detail?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSettingPcapBucketVerify = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/setting/pcap_bucket/verify',
    tags: ['Orgs Setting'],
    summary: 'verifyOrgCustomBucket',
    description:
      'Verify Customer PCAP Bucket\n\n**Note**: If successful, a “VERIFIED” file will be created in the bucket',
  })
  .input(
    type({ org_id: type('string.uuid'), bucket: type('string'), verify_token: type('string') }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSettingZscalerSetup = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/setting/zscaler/setup',
    tags: ['Orgs Devices Zscaler'],
    summary: 'setupOrgZscalerCredential',
    description: 'To setup Zscaler credential\n',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'cloud_name?': type('string'),
      'partner_key?': type('string'),
      'password?': type('string'),
      'username?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSettingAppNameLink = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/setting/{app_name}/link',
    tags: ['Orgs OAuth'],
    summary: 'getOrgOauthAppLinkedStatusAndUrl_deprecated',
    description:
      'Kept for backward compatibility. \nUse `/api/v1/orgs/{org_id}/setting/{app_name}/link` instead.\n\nGet Org Level OAuth Application Linked Status',
    deprecated: true,
  })
  .input(
    type({ org_id: type('string.uuid'), app_name: type('string'), 'forward?': type('string') }),
  )
  .output(OauthAppStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdSettingAppNameLink = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/setting/{app_name}/link',
    tags: ['Orgs OAuth'],
    summary: 'deleteOrgOauthAppAuthorization',
    description:
      'Kept for backward compatibility. \nUse `/api/v1/orgs/{org_id}/setting/{app_name}/link` instead.\n\nDelete Org Level OAuth Application Authorization With Mist Portal',
    deprecated: true,
    successDescription: 'Successful',
  })
  .input(type({ org_id: type('string.uuid'), app_name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSettingAppNameLinkAccounts = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/setting/{app_name}/link_accounts',
    tags: ['Orgs OAuth'],
    summary: 'getOrgOauthAppLinkedStatusAndUrl',
    description: 'Get Org Level OAuth Application Linked Status',
  })
  .input(
    type({ org_id: type('string.uuid'), app_name: type('string'), 'forward?': type('string') }),
  )
  .output(OauthAppStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdSettingAppNameLinkAccounts = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/setting/{app_name}/link_accounts',
    tags: ['Orgs OAuth'],
    summary: 'deleteOrgOauthAppAuthorization',
    description: 'Delete Org Level OAuth Application Authorization With Mist Portal',
    successDescription: 'Successful',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      app_name: type('string'),
      account_id: type('string').describe('Linked app(zoom/teams) account id'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSitegroups = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/sitegroups',
    tags: ['Orgs Sitegroups'],
    summary: 'getOrgSiteGroups',
    description: 'Get Org Site Groups',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type(type(SitegroupSchema).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSitegroups = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/sitegroups',
    tags: ['Orgs Sitegroups'],
    summary: 'createOrgSiteGroup',
    description: 'Create Org Site Group',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string'),
      'site_ids?': type('string.uuid[]'),
    }),
  )
  .output(SitegroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSitegroupsSitegroupId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/sitegroups/{sitegroup_id}',
    tags: ['Orgs Sitegroups'],
    summary: 'getOrgSiteGroup',
    description: 'Get Org Site Group',
  })
  .input(type({ org_id: type('string.uuid'), sitegroup_id: type('string.uuid') }))
  .output(SitegroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdSitegroupsSitegroupId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/sitegroups/{sitegroup_id}',
    tags: ['Orgs Sitegroups'],
    summary: 'updateOrgSiteGroup',
    description: 'Update Org Site Group',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      sitegroup_id: type('string.uuid'),
      id: type('string.uuid'),
      name: type('string'),
    }),
  )
  .output(SitegroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdSitegroupsSitegroupId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/sitegroups/{sitegroup_id}',
    tags: ['Orgs Sitegroups'],
    summary: 'deleteOrgSiteGroup',
    description: 'Delete Org Site Group',
  })
  .input(type({ org_id: type('string.uuid'), sitegroup_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSites = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/sites',
    tags: ['Orgs Sites'],
    summary: 'getOrgSites',
    description: 'Get Org Sites',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(type(SiteSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSites = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/sites',
    tags: ['Orgs Sites'],
    summary: 'createOrgSite',
    description: 'Create Org Site',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      '?': type('string.uuid').describe('Site Template ID'),
      'address?': type('string').describe('full address of the site'),
      'alarmtemplate_id?': type('string.uuid | null').describe(
        'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
      ),
      'aptemplate_id?': type('string').describe('AP Template ID, used by APs'),
      'country_code?': type('string').describe(
        'country code for the site (for AP config generation), in two-character',
      ),
      'created_time?': type('number'),
      'gatewaytemplate_id?': type('string.uuid | null').describe(
        'Gateway Template ID, used by gateways',
      ),
      'id?': type('string.uuid'),
      'latlng?': type({
        'lat?': type('number').describe('latitude'),
        'lng?': type('number').describe('longitude'),
      }).describe('site location'),
      'modified_time?': type('number'),
      name: type('string'),
      'networktemplate_id?': type('string.uuid | null').describe(
        'Network Template ID, this takes precedence over Site Settings',
      ),
      'notes?': type('string').describe('optional, any notes about the site'),
      'rftemplate_id?': type('string.uuid | null').describe(
        'RF Template ID, this takes precedence over Site Settings',
      ),
      'secpolicy_id?': type('string.uuid | null').describe('SecPolicy ID'),
      'sitegroup_ids?': type('string.uuid[]').describe('sitegroups this site belongs to'),
      'timezone?': type('string').describe('Timezone the site is at'),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSitesCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/sites/count',
    tags: ['Orgs Sites'],
    summary: 'countOrgSites',
    description: 'Count Sites',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'distinct?': type(
        "'analytic_enabled' | 'app_waking' | 'asset_enabled' | 'auto_upgrade_enabled' | 'auto_upgrade_version' | 'country_code' | 'honeypot_enabled' | 'id' | 'locate_unconnected' | 'mesh_enabled' | 'name' | 'rogue_enabled' | 'remote_syslog_enabled' | 'rtsa_enabled' | 'vna_enabled' | 'wifi_enabled'",
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSitesSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/sites/search',
    tags: ['Orgs Sites'],
    summary: 'searchOrgSites',
    description: 'Search Sites',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'analytic_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'app_waking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'asset_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'auto_upgrade_enabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'auto_upgrade_version?': type('string'),
      'country_code?': type('string'),
      'honeypot_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('string'),
      'locate_unconnected?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mesh_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string'),
      'rogue_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'remote_syslog_enabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'rtsa_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'vna_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'wifi_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(
        type(
          type({
            auto_upgrade_enabled: 'boolean',
            auto_upgrade_version: 'string',
            country_code: 'string | null',
            honeypot_enabled: 'boolean',
            id: 'string.uuid',
            name: 'string',
            org_id: 'string.uuid',
            site_id: 'string.uuid',
            timestamp: 'number',
            timezone: 'string',
            vna_enabled: 'boolean',
            wifi_enabled: 'boolean',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSitesSiteNameMapsImport = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/sites/{site_name}/maps/import',
    tags: ['Orgs Sites'],
    summary: 'importOrgMapToSite',
    description:
      'Import data from files is a multipart POST which has an file, an optional json, and an optional csv, to create floorplan, assign matching inventory to specific site, place ap if name or mac matches\n\n#### Request\n\n```\n"json": a JSON string describing your upload\n"file": a binary file\n```',
  })
  .input(type({ org_id: type('string.uuid'), site_name: type('string') }))
  .output(
    type({
      aps: type(
        type(
          type({
            action:
              "'placed' | 'assigned-placed' | 'named-placed' | 'assigned-named-placed' | 'ignored'",
            floorplan_id: 'string.uuid',
            'height?': 'number',
            mac: 'string',
            map_id: 'string.uuid',
            orientation: 'number',
            'reason?': 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      floorplans: type(
        type(
          type({
            action: 'string',
            id: 'string.uuid',
            map_id: 'string.uuid',
            name: 'string',
            'reason?': 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'for_site?': 'boolean',
      site_id: 'string.uuid',
      summary: type({
        num_ap_assigned: 'number.integer',
        num_inv_assigned: 'number.integer',
        num_map_assigned: 'number.integer',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSitetemplates = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/sitetemplates',
    tags: ['Orgs Site Templates'],
    summary: 'getOrgSiteTemplates',
    description: 'get Org Site Templates',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(SitetemplateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSitetemplates = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/sitetemplates',
    tags: ['Orgs Site Templates'],
    summary: 'createOrgSiteTemplates',
    description: 'Create Org Site Template',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'auto_upgrade?': type({
        'day_of_week?': 'string',
        'enabled?': 'boolean',
        'time_of_day?': 'string',
        'version?': 'string',
      }),
      'name?': type('string'),
      'vars?': type({ 'SSID_STR?': 'string', 'VLAN_ID?': 'string' }),
    }),
  )
  .output(SitetemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSitetemplatesSitetemplateId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/sitetemplates/{sitetemplate_id}',
    tags: ['Orgs Site Templates'],
    summary: 'getOrgSiteTemplate',
    description: 'Get Org Site Template',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid'), sitetemplate_id: type('string.uuid') }))
  .output(SitetemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdSitetemplatesSitetemplateId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/sitetemplates/{sitetemplate_id}',
    tags: ['Orgs Site Templates'],
    summary: 'updateOrgSiteTemplate',
    description: 'Update Org Site Template',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      sitetemplate_id: type('string.uuid'),
      'auto_upgrade?': type({
        'day_of_week?': 'string',
        'enabled?': 'boolean',
        'time_of_day?': 'string',
        'version?': 'string',
      }),
      'name?': type('string'),
      'vars?': type({ 'SSID_STR?': 'string', 'VLAN_ID?': 'string' }),
    }),
  )
  .output(SitetemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdSitetemplatesSitetemplateId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/sitetemplates/{sitetemplate_id}',
    tags: ['Orgs Site Templates'],
    summary: 'deleteOrgSiteTemplate',
    description: 'Delete Org Site Template',
  })
  .input(type({ org_id: type('string.uuid'), sitetemplate_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSsoroles = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/ssoroles',
    tags: ['Orgs SSO Roles'],
    summary: 'getOrgSsoRoles',
    description: 'Get Org SSO Roles',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(SsoroleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSsoroles = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/ssoroles',
    tags: ['Orgs SSO Roles'],
    summary: 'createOrgSsoRole',
    description: 'Create Org SSO Role',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'msp_id?': type('string.uuid'),
      name: type('string'),
      privileges: type(type(PrivilegesSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'site_id?': type('string.uuid'),
    }),
  )
  .output(SsoroleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSsorolesSsoroleId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/ssoroles/{ssorole_id}',
    tags: ['Orgs SSO Roles'],
    summary: 'getOrgSsoRole',
    description: 'Get Org SSO Role Details',
  })
  .input(type({ org_id: type('string.uuid'), ssorole_id: type('string.uuid') }))
  .output(SsoroleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdSsorolesSsoroleId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/ssoroles/{ssorole_id}',
    tags: ['Orgs SSO Roles'],
    summary: 'updateOrgSsoRole',
    description: 'Update Org SSO Role',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      ssorole_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'msp_id?': type('string.uuid'),
      name: type('string'),
      privileges: type(type(PrivilegesSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'site_id?': type('string.uuid'),
    }),
  )
  .output(SsoroleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdSsorolesSsoroleId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/ssoroles/{ssorole_id}',
    tags: ['Orgs SSO Roles'],
    summary: 'deleteOrgSsoRole',
    description: 'Delete Org SSO Role',
  })
  .input(type({ org_id: type('string.uuid'), ssorole_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSsos = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/ssos',
    tags: ['Orgs SSO'],
    summary: 'getOrgSsos',
    description: 'Get Org SSO Configuration',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(SsoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSsos = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/ssos',
    tags: ['Orgs SSO'],
    summary: 'createOrgSso',
    description: 'Create Org SSO Configuration',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number'),
      'custom_logout_url?': type('string').describe(
        'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
      ),
      'default_role?': type('string').describe(
        'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
      ),
      'domain?': type('string'),
      'id?': type('string.uuid'),
      'idp_cert?': type('string').describe(
        'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
      ),
      'idp_sign_algo?': type('string').describe(
        'if `idp_type`==`saml`. Signing algorithm for SAML Assertion',
      ),
      'idp_sso_url?': type('string').describe('IDP Single-Sign-On URL'),
      'idp_type?': type("'saml' | 'ldap' | 'oauth'"),
      'ignore_unmatched_roles?': type('boolean').describe(
        'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
      ),
      'issuer?': type('string').describe('if `idp_type`==`saml`. IDP issuer URL'),
      'ldap_base_dn?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_bind_dn?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_bind_password?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_certs?': type('string[]').describe('if `idp_type`==`ldap`'),
      'ldap_client_cert?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_client_key?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_group_attr?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_group_dn?': type('string').describe('if `ldap_type`==`custom`'),
      'ldap_group_filter?': type('string').describe('if `ldap_type`==`custom`'),
      'ldap_server_hosts?': type('string[]').describe('if `idp_type`==`ldap`'),
      'ldap_type?': type("'ad' | 'okta' | 'custom'").describe('if `idp_type`==`ldap`'),
      'ldap_user_filter?': type('string').describe(
        '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
      ),
      'modified_time?': type('number'),
      'msp_id?': type('string.uuid'),
      name: type('string').describe('name'),
      'nameid_format?': type("'email' | 'unspecified'").describe('if `idp_type`==`saml`'),
      'oauth_cc_client_id?': type('string').describe('if `oauth_type`==`okta`, Client Credentials'),
      'oauth_cc_client_secret?': type('string').describe(
        'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
      ),
      'oauth_discovery_url?': type('string').describe('if `idp_type`==`oauth`'),
      'oauth_ropc_client_id?': type('string').describe(
        'ropc = Resource Owner Password Credentials',
      ),
      'oauth_ropc_secret?': type('string').describe(
        'oauth_ropc_client_secret can be empty if oauth_type is azure',
      ),
      'oauth_tenant_id?': type('string').describe('if `oauth_type`==`okta`, oauth_tenant_id'),
      'oauth_type?': type("'azure' | 'okta'"),
      'role_attr_extraction?': type('string').describe(
        'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
      ),
      'role_attr_from?': type('string').describe(
        ' name of the attribute in SAML Assertion to extract role from',
      ),
      'site_id?': type('string.uuid'),
      'type?': type('string'),
    }),
  )
  .output(SsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSsosSsoId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/ssos/{sso_id}',
    tags: ['Orgs SSO'],
    summary: 'getOrgSso',
    description: 'Get Org SSO Configuration Details',
  })
  .input(type({ org_id: type('string.uuid'), sso_id: type('string.uuid') }))
  .output(SsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdSsosSsoId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/ssos/{sso_id}',
    tags: ['Orgs SSO'],
    summary: 'updateOrgSso',
    description: 'Update Org SSO Configuration',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      sso_id: type('string.uuid'),
      'created_time?': type('number'),
      'custom_logout_url?': type('string').describe(
        'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
      ),
      'default_role?': type('string').describe(
        'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
      ),
      'domain?': type('string'),
      'id?': type('string.uuid'),
      'idp_cert?': type('string').describe(
        'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
      ),
      'idp_sign_algo?': type('string').describe(
        'if `idp_type`==`saml`. Signing algorithm for SAML Assertion',
      ),
      'idp_sso_url?': type('string').describe('IDP Single-Sign-On URL'),
      'idp_type?': type("'saml' | 'ldap' | 'oauth'"),
      'ignore_unmatched_roles?': type('boolean').describe(
        'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
      ),
      'issuer?': type('string').describe('if `idp_type`==`saml`. IDP issuer URL'),
      'ldap_base_dn?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_bind_dn?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_bind_password?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_certs?': type('string[]').describe('if `idp_type`==`ldap`'),
      'ldap_client_cert?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_client_key?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_group_attr?': type('string').describe('if `idp_type`==`ldap`'),
      'ldap_group_dn?': type('string').describe('if `ldap_type`==`custom`'),
      'ldap_group_filter?': type('string').describe('if `ldap_type`==`custom`'),
      'ldap_server_hosts?': type('string[]').describe('if `idp_type`==`ldap`'),
      'ldap_type?': type("'ad' | 'okta' | 'custom'").describe('if `idp_type`==`ldap`'),
      'ldap_user_filter?': type('string').describe(
        '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
      ),
      'modified_time?': type('number'),
      'msp_id?': type('string.uuid'),
      name: type('string').describe('name'),
      'nameid_format?': type("'email' | 'unspecified'").describe('if `idp_type`==`saml`'),
      'oauth_cc_client_id?': type('string').describe('if `oauth_type`==`okta`, Client Credentials'),
      'oauth_cc_client_secret?': type('string').describe(
        'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
      ),
      'oauth_discovery_url?': type('string').describe('if `idp_type`==`oauth`'),
      'oauth_ropc_client_id?': type('string').describe(
        'ropc = Resource Owner Password Credentials',
      ),
      'oauth_ropc_secret?': type('string').describe(
        'oauth_ropc_client_secret can be empty if oauth_type is azure',
      ),
      'oauth_tenant_id?': type('string').describe('if `oauth_type`==`okta`, oauth_tenant_id'),
      'oauth_type?': type("'azure' | 'okta'"),
      'role_attr_extraction?': type('string').describe(
        'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
      ),
      'role_attr_from?': type('string').describe(
        ' name of the attribute in SAML Assertion to extract role from',
      ),
      'site_id?': type('string.uuid'),
      'type?': type('string'),
    }),
  )
  .output(SsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdSsosSsoId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/ssos/{sso_id}',
    tags: ['Orgs SSO'],
    summary: 'deleteOrgSso',
    description: 'Delete Org SSO Configuration',
  })
  .input(type({ org_id: type('string.uuid'), sso_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSsosSsoIdFailures = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/ssos/{sso_id}/failures',
    tags: ['Orgs SSO'],
    summary: 'getOrgSsoLatestFailures',
    description: 'Get Org SSO Latest Failures',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      sso_id: type('string.uuid'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      results: type(
        type(type({ detail: 'string', saml_assertion_xml: 'string', timestamp: 'number' })).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSsosSsoIdMetadata = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/ssos/{sso_id}/metadata',
    tags: ['Orgs SSO'],
    summary: 'getOrgSsoSamlMetadata',
    description: 'Get Org SSO SAML Metadata',
  })
  .input(type({ org_id: type('string.uuid'), sso_id: type('string.uuid') }))
  .output(
    type({ acs_url: 'string', entity_id: 'string', logout_url: 'string', metadata_xml: 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSsosSsoIdMetadataXml = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/ssos/{sso_id}/metadata.xml',
    tags: ['Orgs SSO'],
    summary: 'downloadOrgSsoSamlMetadata',
    description:
      'Download Org SSO SAML Metdata\n\nExample of metadata.xml:\n```xml\n<?xml version="1.0" encoding="UTF-8"?><md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://api.mist.com/api/v1/saml/5hdF5g/login" validUntil="2027-10-12T21:59:01Z" xmlns:ds="http://www.w3.org/2000/09/xmldsig#">\n    <md:SPSSODescriptor AuthnRequestsSigned="false" WantAssertionsSigned="true" protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol">\n        <md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/5hdF5g/logout" />\n        <md:NameIDFormat>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified</md:NameIDFormat>\n        <md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/5hdF5g/login" index="0" isDefault="true"/>\n        <md:AttributeConsumingService index="0">\n            <md:ServiceName xml:lang="en-US">Mist</md:ServiceName>\n            <md:RequestedAttribute Name="Role" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="true"/>\n            <md:RequestedAttribute Name="FirstName" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="false"/>\n            <md:RequestedAttribute Name="LastName" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" isRequired="false"/>\n        </md:AttributeConsumingService>\n    </md:SPSSODescriptor>\n</md:EntityDescriptor>\n```',
  })
  .input(type({ org_id: type('string.uuid'), sso_id: type('string.uuid') }))
  .output(type('File').describe('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSsrUpgrade = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/ssr/upgrade',
    tags: ['Orgs Devices SSR'],
    summary: 'getOrgSsrUpgrades',
    description: 'Get Org SSR Upgrades',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(SsrUpgradeResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSsrUpgrade = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/ssr/upgrade',
    tags: ['Orgs Devices SSR'],
    summary: 'upgradeOrgSsrs',
    description: 'Upgrade Org SSRs',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'channel?': type("'stable' | 'beta' | 'alpha'").describe('upgrade channel to follow'),
      device_ids: type('string.uuid[]').describe('list of 128T device IDs to upgrade'),
      'reboot_at?': type('number.integer').describe(
        'reboot start time in epoch seconds, default is start_time, -1 disables reboot',
      ),
      'start_time?': type('number.integer').describe(
        '128T firmware download start time in epoch seconds, default is now, -1 disables download',
      ),
      'strategy?': type("'big_bang' | 'serial'").describe(
        '* `big_bang`: upgrade all at once\n* `serial`: one at a time',
      ),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('128T firmware version to upgrade (e.g. 5.3.0-93)'),
    }),
  )
  .output(SsrUpgradeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSsrUpgradeUpgradeIdCancel = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/ssr/upgrade/{upgrade_id}/cancel',
    tags: ['Orgs Devices SSR'],
    summary: 'cancelOrgSsrUpgrade',
    description:
      'Best effort to cancel an upgrade. Devices which are already upgraded wont be touched↵\n',
  })
  .input(type({ org_id: type('string.uuid'), upgrade_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdSsrVersions = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/ssr/versions',
    tags: ['Orgs Devices'],
    summary: 'getOrgSsrUpgradeInfo',
    description: 'Get Org SSD Ugprade information',
  })
  .input(type({ org_id: type('string.uuid'), 'channel?': type('string') }))
  .output(
    type(
      type(
        type({
          _version: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'default?': 'boolean',
          package: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          version: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStats = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats',
    tags: ['Orgs Stats'],
    summary: 'getOrgStats',
    description: 'Get Org Stats',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(StatsOrgSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsAssets = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/assets',
    tags: ['Orgs Stats'],
    summary: 'getOrgAssetsStats',
    description: 'Get Org Assets Stats',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(type(StatsAssetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsAssetsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/assets/count',
    tags: ['Orgs Assets'],
    summary: 'countOrgAssetsByDistanceField',
    description: 'Count Org Assets',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'distinct?': type(
        "'site_id' | 'mac' | 'map_id' | 'ibeacon_uuid' | 'ibeacon_major' | 'ibeacon_minor'",
      ),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsAssetsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/assets/search',
    tags: ['Orgs Assets'],
    summary: 'searchOrgAssets',
    description: 'Search for Org Assets',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'site_id?': type('string.uuid'),
      'mac?': type('string'),
      'device_name?': type('string'),
      'name?': type('string'),
      'map_id?': type('string.uuid'),
      'ibeacon_uuid?': type('string.uuid'),
      'ibeacon_major?': type('string'),
      'ibeacon_minor?': type('string'),
      'eddystone_uid_namespace?': type('string'),
      'eddystone_uid_instance?': type('string'),
      'eddystone_url?': type('string'),
      'ap_mac?': type('string'),
      'beam?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rssi?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(StatsAssetSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsBgpPeersCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/bgp_peers/count',
    tags: ['Orgs Devices Utilities'],
    summary: 'countOrgBgpStats',
    description: 'Count Org BGP Stats',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type({
      'distinct?': 'string',
      'end?': 'number',
      'limit?': 'number.integer',
      'results?': type(type({ 'count?': 'number.integer', 'mac?': 'string' })).array(),
      'start?': 'number',
      'total?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsBgpPeersSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/bgp_peers/search',
    tags: ['Orgs Devices Utilities'],
    summary: 'searchOrgBgpStats',
    description: 'Search Org BGP Stats',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type({
      'end?': 'number',
      'limit?': 'number.integer',
      'results?': type(StatsBgpSchema).array(),
      'start?': 'number',
      'total?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsDevices = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/devices',
    tags: ['Orgs Stats'],
    summary: 'getOrgDevicesStats',
    description:
      'Org Devices stats\nThis API renders some high-level device stats, pagination is assumed and returned in response header (as the response is an array)\n',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'type?': type("'ap' | 'switch' | 'gateways' | 'all'"),
      'status?': type("'all' | 'connected' | 'disconnected'"),
      'site_id?': type('string.uuid'),
      'mac?': type('string'),
      'evpntopo_id?': type('string.uuid'),
      'evpn_unused?': type('string'),
    }),
  )
  .output(
    type(
      type(type(StatsDeviceApSchema).or(StatsDeviceSwitchSchema)).or(StatsDeviceGatewaySchema),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsMxedges = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/mxedges',
    tags: ['Orgs Stats'],
    summary: 'getOrgMxEdgesStats',
    description: 'Get Org MxEdge Stats',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'for_site?': type("'true' | 'false' | 'any'"),
    }),
  )
  .output(type(StatsMxedgeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsMxedgesMxedgeId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/mxedges/{mxedge_id}',
    tags: ['Orgs Stats'],
    summary: 'getOrgMxEdgeStats',
    description: 'Get Org MxEdge Details Stats',
  })
  .input(type({ org_id: type('string.uuid'), mxedge_id: type('string.uuid') }))
  .output(StatsMxedgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsOtherdevicesDeviceMac = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/otherdevices/{device_mac}',
    tags: ['Orgs Devices Others'],
    summary: 'getOrgOtherDeviceStats',
    description: 'Get Otherdevice Stats',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid'), device_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
  .output(StatsDeviceOtherSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsPortsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/ports/search',
    tags: ['Sites Devices Stats'],
    summary: 'searchOrgSwOrGwPorts',
    description: 'Search Switch / Gateway Ports',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'full_duplex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mac?': type('string'),
      'neighbor_mac?': type('string'),
      'neighbor_port_desc?': type('string'),
      'neighbor_system_name?': type('string'),
      'poe_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'poe_mode?': type('string'),
      'poe_on?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'port_id?': type('string'),
      'port_mac?': type('string'),
      'power_draw?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'tx_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bytes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_bps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_errors?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_errors?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_mcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_bcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_mcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'speed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'mac_limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'mac_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stp_state?': type("'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'"),
      'stp_role?': type("'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'"),
      'auth_state?': type("'init' | 'authenticated' | 'authenticating' | 'held'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(StatsSwitchPortSchema).array(),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsSwitchPortsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/switch_ports/count',
    tags: ['Orgs Stats'],
    summary: 'countOrgByDisctinctAttributesOfSwitchPorts',
    description: 'Count by Distinct Attributes of Switch/Gateway Ports',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'distinct?': type(
        "'port_id' | 'port_mac' | 'full_duplex' | 'mac' | 'neighbor_mac' | 'neighbor_port_desc' | 'neighbor_system_name' | 'poe_disabled' | 'poe_mode' | 'poe_on' | 'speed' | 'up'",
      ),
      'full_duplex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mac?': type('string'),
      'neighbor_mac?': type('string'),
      'neighbor_port_desc?': type('string'),
      'neighbor_system_name?': type('string'),
      'poe_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'poe_mode?': type('string'),
      'poe_on?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'port_id?': type('string'),
      'port_mac?': type('string'),
      'power_draw?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'tx_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bytes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_bps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_mcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_bcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_mcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'speed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'stp_state?': type("'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'"),
      'stp_role?': type("'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'"),
      'auth_state?': type("'init' | 'authenticated' | 'authenticating' | 'held'"),
      'up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(type(type({ count: 'number.integer', mac: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsTunnelsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/tunnels/count',
    tags: ['Orgs Stats Tunnels'],
    summary: 'countOrgTunnelsStats',
    description: 'Count Mist Tunnels Stats',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'distinct?': type("'auth_algo'"),
      'type?': type("'wxtunnel' | 'wan'"),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsTunnelsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/tunnels/search',
    tags: ['Orgs Stats Tunnels'],
    summary: 'searchOrgTunnelsStats',
    description: 'Search Org Tunnels Stats',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'mxcluster_id?': type('string'),
      'site_id?': type('string'),
      'wxtunnel_id?': type('string'),
      'ap?': type('string'),
      'mac?': type('string'),
      'node?': type('string'),
      'peer_ip?': type('string'),
      'peer_host?': type('string'),
      'ip?': type('string'),
      'tunnel_name?': type('string'),
      'protocol?': type('string'),
      'auth_algo?': type('string'),
      'encrypt_algo?': type('string'),
      'ike_version?': type('string'),
      'up?': type('string'),
      'type?': type("'wxtunnel' | 'wan'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(StatsMxtunnelSchema).or(StatsWantunnelSchema)).array(),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsVpnPeersCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/vpn_peers/count',
    tags: ['Orgs VPNs'],
    summary: 'countOrgPeerPathStats',
    description: 'Count Org Peer Path Statgs',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'distinct?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdStatsVpnPeersSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/stats/vpn_peers/search',
    tags: ['Orgs VPNs'],
    summary: 'searchOrgPeerPathStats',
    description: 'Search Org Peer Path Stats',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(
    type({
      end: 'number',
      limit: 'number.integer',
      'next?': 'string',
      results: type(
        type(
          type({
            'is_active?': type('boolean').describe('Redundancy status of the associated interface'),
            'last_seen?': 'number',
            'latency?': 'number',
            'mac?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('router mac address'),
            'mos?': 'number',
            'mtu?': 'number.integer',
            'org_id?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'peer_mac?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('peer router mac address'),
            'peer_port_id?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('peer router device interface'),
            'peer_router_name?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'peer_site_id?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'port_id?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('router device interface'),
            'router_name?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'site_id?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'type?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('`ipsec`for SRX, `svr` for 128T'),
            'up?': 'boolean',
            'uptime?': 'number.integer',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/subscriptions',
    tags: ['Orgs Subscriptions'],
    summary: 'subscribeOrgAlarmsReports',
    description:
      'Subscribe to Org Alarms/Reports\nSubscriptions define how Org Alarms/Reports are delivered to whom',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdSubscriptions = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/subscriptions',
    tags: ['Orgs Subscriptions'],
    summary: 'unsubscribeOrgAlarmsReports',
    description:
      'Unsubscribe from Org Alarms/Reports\nSubscriptions define how Org Alarms/Reports are delivered to whom',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdTemplates = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/templates',
    tags: ['Orgs Templates'],
    summary: 'getOrgTemplates',
    description: 'Get Org Templates',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(TemplateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdTemplates = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/templates',
    tags: ['Orgs Templates'],
    summary: 'createOrgTemplate',
    description: 'Create Org Template',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'applies?': type({
        'org_id?': type('string.uuid').describe(
          'org id, should be the same as the org, this shadows sitegroup_ids and site_ids',
        ),
        'site_ids?': type('string.uuid[]').describe('list of site ids'),
        'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids'),
      }).describe(
        'where this template should be applied to, can be org_id, site_ids, sitegroup_ids',
      ),
      'created_time?': type('number'),
      'deviceprofile_ids?': type('string.uuid[]').describe('list of Device Profile ids'),
      'exceptions?': type({
        'site_ids?': type('string.uuid[]').describe('list of site ids'),
        'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids'),
      }).describe('where this template should not be applied to (takes precedence)'),
      'filter_by_deviceprofile?': type('boolean').describe(
        'whether to further filter by Device Profile',
      ),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string'),
    }),
  )
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/templates/{template_id}',
    tags: ['Orgs Templates'],
    summary: 'getOrgTemplate',
    description: 'Get Org Template Details',
  })
  .input(type({ org_id: type('string.uuid'), template_id: type('string.uuid') }))
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdTemplatesTemplateId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/templates/{template_id}',
    tags: ['Orgs Templates'],
    summary: 'updateOrgTemplate',
    description: 'Update Org Template',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      template_id: type('string.uuid'),
      'applies?': type({
        'org_id?': type('string.uuid').describe(
          'org id, should be the same as the org, this shadows sitegroup_ids and site_ids',
        ),
        'site_ids?': type('string.uuid[]').describe('list of site ids'),
        'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids'),
      }).describe(
        'where this template should be applied to, can be org_id, site_ids, sitegroup_ids',
      ),
      'created_time?': type('number'),
      'deviceprofile_ids?': type('string.uuid[]').describe('list of Device Profile ids'),
      'exceptions?': type({
        'site_ids?': type('string.uuid[]').describe('list of site ids'),
        'sitegroup_ids?': type('string.uuid[]').describe('list of sitegroup ids'),
      }).describe('where this template should not be applied to (takes precedence)'),
      'filter_by_deviceprofile?': type('boolean').describe(
        'whether to further filter by Device Profile',
      ),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string'),
    }),
  )
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdTemplatesTemplateId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/templates/{template_id}',
    tags: ['Orgs Templates'],
    summary: 'deleteOrgTemplate',
    description: 'Delete Org Template',
  })
  .input(type({ org_id: type('string.uuid'), template_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdTemplatesTemplateIdClone = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/templates/{template_id}/clone',
    tags: ['Orgs Templates'],
    summary: 'cloneOrgTemplate',
    description: 'Clone Org Template',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      template_id: type('string.uuid'),
      'name?': type('string'),
    }),
  )
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdTickets = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/tickets',
    tags: ['Orgs Tickets'],
    summary: 'getOrgTickets',
    description: 'Get Tickets of an Org',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(type(TicketSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdTickets = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/tickets',
    tags: ['Orgs Tickets'],
    summary: 'createOrgTicket',
    description: 'Create a support ticket',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'case_number?': type('string'),
      'comments?': type(
        type({
          'attachments?': type(
            type({
              'content_type?': 'string',
              'content_url?': 'string',
              'size?': 'number.integer',
            }),
          ).array(),
          author: 'string',
          comment: 'string',
          created_at: 'number.integer',
        }),
      ).array(),
      'created_at?': type('number.integer'),
      'id?': type('string.uuid'),
      'requester?': type('string'),
      'requester_email?': type('string.email').describe('email of the requester'),
      'status?': type("'open' | 'pending' | 'solved' | 'closed'").describe(
        'Status open: ticket is open, Mist is working on it \n* pending: ticket is open and Requester attention is needed (e.g. Mist is asking for some more information) \n* solved: ticket is marked as solved / considered by Mist (requester can update it, causing it to re-open; or rate it) \n* closed: ticket is archived and cannot be changed',
      ),
      subject: type('string'),
      type: type('string').describe('question (default) / bug / critical'),
      'updated_at?': type('number.integer'),
    }),
  )
  .output(TicketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdTicketsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/tickets/count',
    tags: ['Orgs Tickets'],
    summary: 'countOrgTickets',
    description: 'Count Org Tickets',
  })
  .input(type({ org_id: type('string.uuid'), 'distinct?': type("'status' | 'type'") }))
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdTicketsTicketId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/tickets/{ticket_id}',
    tags: ['Orgs Tickets'],
    summary: 'getOrgTicket',
    description: 'Get support ticket details',
  })
  .input(type({ org_id: type('string.uuid'), ticket_id: type('string.uuid') }))
  .output(TicketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdTicketsTicketId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/tickets/{ticket_id}',
    tags: ['Orgs Tickets'],
    summary: 'updateOrgTicket',
    description: 'Update support ticket',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      ticket_id: type('string.uuid'),
      'case_number?': type('string'),
      'comments?': type(
        type({
          'attachments?': type(
            type({
              'content_type?': 'string',
              'content_url?': 'string',
              'size?': 'number.integer',
            }),
          ).array(),
          author: 'string',
          comment: 'string',
          created_at: 'number.integer',
        }),
      ).array(),
      'created_at?': type('number.integer'),
      'id?': type('string.uuid'),
      'requester?': type('string'),
      'requester_email?': type('string.email').describe('email of the requester'),
      'status?': type("'open' | 'pending' | 'solved' | 'closed'").describe(
        'Status open: ticket is open, Mist is working on it \n* pending: ticket is open and Requester attention is needed (e.g. Mist is asking for some more information) \n* solved: ticket is marked as solved / considered by Mist (requester can update it, causing it to re-open; or rate it) \n* closed: ticket is archived and cannot be changed',
      ),
      subject: type('string'),
      type: type('string').describe('question (default) / bug / critical'),
      'updated_at?': type('number.integer'),
    }),
  )
  .output(TicketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdTicketsTicketIdComments = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/tickets/{ticket_id}/comments',
    tags: ['Orgs Tickets'],
    summary: 'addOrgTicketComment',
    description: 'Add Comment to support ticket',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      ticket_id: type('string.uuid'),
      'comment?': type('string'),
    }),
  )
  .output(TicketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdTroubleshoot = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/troubleshoot',
    tags: ['Orgs Marvis'],
    summary: 'troubleshootOrgClient',
    description:
      'Troubleshoot sites, devices, clients, and wired clients. See search APIs for device information:\n- [search Device](/#tag/Orgs-Devices/operation/searchOrgDevices)\n- [search Wireless Client](/#tag/Orgs-Devices/operation/searchOrgClientsWireless)\n- [search Wired Client](/#tag/Orgs-Devices/operation/searchOrgClientsWired)\n\n**NOTE**: requires Marvis subscription license',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'mac?': type('string'),
      'site_id?': type('string.uuid'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'type?': type("'wireless' | 'wired' | 'wan'"),
    }),
  )
  .output(
    type({
      'end?': 'number.integer',
      'results?': type(
        type({
          'category?': 'string',
          'reason?': 'string',
          'recommendation?': 'string',
          'text?': 'string',
        }),
      ).array(),
      'start?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdVpns = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/vpns',
    tags: ['Orgs VPNs'],
    summary: 'getOrgsVpns',
    description: 'Get Org VPNs',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(VpnSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdVpns = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/vpns',
    tags: ['Orgs VPNs'],
    summary: 'createOrgVpns',
    description: 'Create Org VPN',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number.integer'),
      'id?': type('string.uuid'),
      'modified_time?': type('number.integer'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      paths: type({
        '[string]': type({
          'bfd_profile?': "'broadband' | 'lte'",
          'ip?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('if different from the wan port'),
        }),
      }),
    }),
  )
  .output(VpnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdVpnsVpnId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/vpns/{vpn_id}',
    tags: ['Orgs VPNs'],
    summary: 'getOrgVpn',
    description: 'getOrgVpn',
    successDescription: 'Example response',
  })
  .input(type({ org_id: type('string.uuid'), vpn_id: type('string.uuid') }))
  .output(VpnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdVpnsVpnId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/vpns/{vpn_id}',
    tags: ['Orgs VPNs'],
    summary: 'updateOrgVpn',
    description: 'update Org Vpn',
    successDescription: 'Example response',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      vpn_id: type('string.uuid'),
      'created_time?': type('number.integer'),
      'id?': type('string.uuid'),
      'modified_time?': type('number.integer'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      paths: type({
        '[string]': type({
          'bfd_profile?': "'broadband' | 'lte'",
          'ip?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('if different from the wan port'),
        }),
      }),
    }),
  )
  .output(VpnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdVpnsVpnId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/vpns/{vpn_id}',
    tags: ['Orgs VPNs'],
    summary: 'deleteOrgVpn',
    description: 'delete Org Vpn',
  })
  .input(type({ org_id: type('string.uuid'), vpn_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWebhooks = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/webhooks',
    tags: ['Orgs Webhooks'],
    summary: 'getOrgWebhooks',
    description: 'Get Org Webhooks',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(WebhookSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdWebhooks = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/webhooks',
    tags: ['Orgs Webhooks'],
    summary: 'createOrgWebhook',
    description:
      'Create Org Webhook\n\n**N.B**. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/device-updowns/mxedge-events Infrastructure topics are supported.',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number'),
      'enabled?': type('boolean').describe('whether webhook is enabled'),
      'for_site?': type('boolean'),
      'headers?': type(type({}))
        .or('null')
        .describe(
          'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
        ),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'name?': type('string | null').describe('name of the webhook'),
      'secret?': type('string | null').describe(
        'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
      ),
      'site_id?': type('string.uuid'),
      'splunk_token?': type('string | null').describe(
        'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
      ),
      'topics?': type(
        type.enumerated(
          'alarms',
          'asset-raw',
          'asset-raw-rssi',
          'audits',
          'client-join',
          'client-sessions',
          'device-events',
          'device-updowns',
          'discovered-raw-rssi',
          'location',
          'mxedge-events',
          'nac-sessions',
          'occupancy-alerts',
          'rssizone',
          'sdkclient-scan-data',
          'vbeacon',
          'wifi-conn-raw',
          'wifi-unconn-raw',
          'zone',
        ),
      )
        .array()
        .describe(
          'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
        ),
      'type?': type("'http-post' | 'splunk' | null").describe(
        'http-post (default) / splunk / google-pubsub / aws-sns',
      ),
      'url?': type('string | null'),
      'verify_cert?': type('boolean').describe(
        'when url uses HTTPS, whether to verify the certificate',
      ),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/webhooks/{webhook_id}',
    tags: ['Orgs Webhooks'],
    summary: 'getOrgWebhook',
    description: 'Get Org Webhook Details',
  })
  .input(type({ org_id: type('string.uuid'), webhook_id: type('string.uuid') }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdWebhooksWebhookId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/webhooks/{webhook_id}',
    tags: ['Orgs Webhooks'],
    summary: 'updateOrgWebhook',
    description: 'Update Org Webhook',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      webhook_id: type('string.uuid'),
      'created_time?': type('number'),
      'enabled?': type('boolean').describe('whether webhook is enabled'),
      'for_site?': type('boolean'),
      'headers?': type(type({}))
        .or('null')
        .describe(
          'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
        ),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'name?': type('string | null').describe('name of the webhook'),
      'secret?': type('string | null').describe(
        'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
      ),
      'site_id?': type('string.uuid'),
      'splunk_token?': type('string | null').describe(
        'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
      ),
      'topics?': type(
        type.enumerated(
          'alarms',
          'asset-raw',
          'asset-raw-rssi',
          'audits',
          'client-join',
          'client-sessions',
          'device-events',
          'device-updowns',
          'discovered-raw-rssi',
          'location',
          'mxedge-events',
          'nac-sessions',
          'occupancy-alerts',
          'rssizone',
          'sdkclient-scan-data',
          'vbeacon',
          'wifi-conn-raw',
          'wifi-unconn-raw',
          'zone',
        ),
      )
        .array()
        .describe(
          'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
        ),
      'type?': type("'http-post' | 'splunk' | null").describe(
        'http-post (default) / splunk / google-pubsub / aws-sns',
      ),
      'url?': type('string | null'),
      'verify_cert?': type('boolean').describe(
        'when url uses HTTPS, whether to verify the certificate',
      ),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/webhooks/{webhook_id}',
    tags: ['Orgs Webhooks'],
    summary: 'deleteOrgWebhook',
    description: 'Delete Org Webhook',
  })
  .input(type({ org_id: type('string.uuid'), webhook_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWiredClientsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/wired_clients/count',
    tags: ['Orgs Clients'],
    summary: 'countOrgClientsWired',
    description:
      'Count by Distinct Attributes of Clients\n\nNote: For list of avaialable `type` values, please refer to [getClientEventsDefinitions](/#tag/Constants/operation/getClientEventsDefinitions)',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'distinct?': type("'port_id' | 'vlan' | 'mac' | 'device_mac' | 'site_id' | 'type'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWiredClientsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/wired_clients/search',
    tags: ['Orgs Clients'],
    summary: 'searchOrgClientsWired',
    description:
      'Search for Wired Clients in org\n\nNote: For list of avaialable `type` values, please refer to [getClientEventsDefinitions](/#tag/Constants/operation/getClientEventsDefinitions)',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'site_id?': type('string'),
      'device_mac?': type('string'),
      'mac?': type('string'),
      'port_id?': type('string'),
      'vlan?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ip?': type('string'),
      'manufacture?': type('string'),
      'text?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(WiredClientResponseSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWlans = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/wlans',
    tags: ['Orgs Wlans'],
    summary: 'getOrgWlans',
    description: 'Get Org Wlans',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(WlanSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdWlans = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/wlans',
    tags: ['Orgs Wlans'],
    summary: 'createOrgWlan',
    description: 'Create Org Wlan',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'acct_interim_interval?': type('number.integer >= 0 & number.integer <= 65535').describe(
        'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
      ),
      'acct_servers?': type(AcctServerSchema)
        .array()
        .describe(
          'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
        ),
      'airwatch?': WlanAirwatchSchema,
      'allow_ipv6_ndp?': type('boolean').describe(
        'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
      ),
      'allow_mdns?': type('boolean').describe(
        'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
      ),
      'allow_ssdp?': type('boolean').describe(
        'only applicable when `limit_bcast`==`tru`e, which allows SSDP',
      ),
      'ap_ids?': type('string.uuid[] | null').describe('list of device ids'),
      'app_limit?': type({
        'apps?': type({}).describe(
          'map from app key to bandwidth in kbps. app key defined in Get Application List',
        ),
        'enabled?': 'boolean',
        'wxtag_ids?': type({}).describe(
          'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps',
        ),
      }).describe('bandwidth limiting for apps (applies to up/down)'),
      'app_qos?': WlanAppQosSchema,
      'apply_to?': type("'site' | 'wxtags' | 'aps' | null"),
      'arp_filter?': type('boolean').describe('whether to enable smart arp filter'),
      'auth?': WlanAuthSchema,
      'auth_server_selection?': type("'ordered' | 'unordered' | null").describe(
        'When ordered, AP will prefer and go back to the first server if possible',
      ),
      'auth_servers?': type(AuthServerSchema)
        .array()
        .describe(
          'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
        ),
      'auth_servers_nas_id?': type('string | null').describe(
        'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
      ),
      'auth_servers_nas_ip?': type('string | null').describe('optional, NAS-IP-ADDRESS to use'),
      'auth_servers_retries?': type('number.integer').describe('radius auth session retries'),
      'auth_servers_timeout?': type('number.integer').describe('radius auth session timeout'),
      'band?': type('string').describe(
        '`band` is deprecated and kept for backward compability. Use bands instead',
      ),
      'band_steer?': type('boolean').describe(
        'whether to enable band_steering, this works only when band==both',
      ),
      'band_steer_force_band5?': type('boolean').describe(
        'force dual-band capable client to connect to 5G',
      ),
      'bands?': type("'24' | '5' | '6'")
        .array()
        .describe('list of radios that the wlan should apply to'),
      'block_blacklist_clients?': type('boolean').describe(
        'whether to block the clients in the blacklist (up to first 256 macs)',
      ),
      'bonjour?': WlanBonjourSchema,
      'cisco_cwa?': WlanCiscoCwaSchema,
      'client_limit_down?': type('number.integer').describe('kbps'),
      'client_limit_down_enabled?': type('boolean').describe(
        'if downlink limiting per-client is enabled',
      ),
      'client_limit_up?': type('number.integer').describe('kbps'),
      'client_limit_up_enabled?': type('boolean').describe(
        'if uplink limiting per-client is enabled',
      ),
      'coa_servers?': type(type(CoaServerSchema).array())
        .or('null')
        .describe('list of COA (change of authorization) servers, optional'),
      'created_time?': type('number'),
      'disable_11ax?': type('boolean').describe('some old WLAN drivers may not be compatible'),
      'disable_ht_vht_rates?': type('boolean').describe('to disable ht or vht rates'),
      'disable_uapsd?': type('boolean').describe('whether to disable U-APSD'),
      'disable_v1_roam_notify?': type('boolean').describe(
        'disable sending v2 roam notification messages',
      ),
      'disable_v2_roam_notify?': type('boolean').describe(
        'disable sending v2 roam notification messages',
      ),
      'disable_wmm?': type('boolean').describe('whether to disable WMM'),
      'dns_server_rewrite?': type(
        type({
          'enabled?': 'boolean',
          'radius_groups?': type({}).describe(
            'map between radius_group and the desired DNS server (IPv4 only)',
          ),
        }),
      )
        .or('null')
        .describe(
          'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
        ),
      'dtim?': type('number.integer'),
      'dynamic_psk?': type(
        type({
          'default_psk?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
            .describe('default PSK to use if cloud WLC is not available, 8-63 characters'),
          'default_vlan_id?': 'number.integer | null',
          'enabled?': 'boolean',
          'source?': "'radius' | 'cloud_psks'",
          'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null').array(),
        }),
      )
        .or('null')
        .describe(
          'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
        ),
      'dynamic_vlan?': type(
        type({
          'default_vlan_id?': type('number.integer >= 1 & number.integer <= 4094 | null').describe(
            'vlan_id to use when there’s no match from RADIUS',
          ),
          'enabled?': type('boolean').describe('whether to enable dynamic vlan'),
          'local_vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
            .array()
            .describe('vlan_ids to be locally bridged'),
          'type?': type("'standard' | 'airespace-interface-name' | null").describe(
            'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
          ),
          'vlans?': type({ '[string]': 'string' }).describe(
            'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
          ),
        }),
      )
        .or('null')
        .describe('for 802.1x'),
      'enable_local_keycaching?': type('boolean').describe('enable AP-AP keycaching via multicast'),
      'enable_wireless_bridging?': type('boolean').describe(
        'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
      ),
      'enabled?': type('boolean').describe('if this wlan is enabled'),
      'for_site?': type('boolean'),
      'hide_ssid?': type('boolean').describe('whether to hide SSID in beacon'),
      'hostname_ie?': type('boolean').describe(
        'include hostname inside IE in AP beacons / probe responses',
      ),
      'hotspot20?': WlanHotspot20Schema,
      'id?': type('string.uuid'),
      'interface?': type(
        "'all' | 'eth0' | 'eth1' | 'eth2' | 'eth3' | 'wxtunnel' | 'mxtunnel' | 'site_mxedge'",
      ).describe('where this WLAN will be connected to'),
      'isolation?': type('boolean').describe('whether to allow clients to talk to each other'),
      'l2_isolation?': type('boolean').describe(
        'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
      ),
      'legacy_overds?': type('boolean').describe(
        'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
      ),
      'limit_bcast?': type('boolean').describe(
        'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
      ),
      'limit_probe_response?': type('boolean').describe(
        'limit probe response base on some heuristic rules',
      ),
      'max_idletime?': type('number.integer >= 60 & number.integer <= 86400').describe(
        'max idle time in seconds',
      ),
      'mist_nac?': type({
        'enabled?': type('boolean').describe(
          'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
        ),
      }),
      'modified_time?': type('number'),
      'msp_id?': type('string.uuid'),
      'mxtunnel?': type({}).describe(
        'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
      ),
      'mxtunnel_id?': type('string.uuid | null').describe(
        'when `interface`=`mxtunnel`, id of the Mist Tunnel',
      ),
      'mxtunnel_name?': type('string | null').describe(
        'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
      ),
      'no_static_dns?': type('boolean').describe(
        'whether to only allow client to use DNS that we’ve learned from DHCP response',
      ),
      'no_static_ip?': type('boolean').describe(
        'whether to only allow client that we’ve learned from DHCP exchange to talk',
      ),
      'portal?': WlanPortalSchema,
      'portal_allowed_hostnames?': type('string[]').describe(
        'list of hostnames without http(s):// (matched by substring)',
      ),
      'portal_allowed_subnets?': type('string[]').describe('list of CIDRs'),
      'portal_api_secret?': type('string | null').describe(
        'api secret (auto-generated) that can be used to sign guest authorization requests',
      ),
      'portal_denied_hostnames?': type('string[]').describe(
        'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
      ),
      'portal_image?': type('string.url | null').describe('Url of portal background image'),
      'portal_sso_url?': type('string | null'),
      'portal_template_url?': type('string | null').describe(
        'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
      ),
      'qos?': type({
        'class?': "'background' | 'best_effort' | 'video' | 'voice'",
        'overwrite?': type('boolean').describe('whether to overwrite QoS'),
      }),
      'radsec?': RadsecSchema,
      'rateset?': type({ '5?': WlanDataratesSchema, '24?': WlanDataratesSchema }),
      'roam_mode?': type("'none' | 'NONE' | 'OKC' | '11r' | null"),
      'schedule?': type({
        'enabled?': 'boolean',
        'hours?': type({}).describe(
          'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
        ),
      }).describe('WLAN operating schedule, default is disabled'),
      'site_id?': type('string.uuid'),
      'sle_excluded?': type('boolean').describe('whether to exclude this WLAN from SLE metrics'),
      ssid: type('string').describe('the name of the SSID'),
      'template_id?': type('string.uuid | null'),
      'thumbnail?': type('string.url | null').describe('Url of portal background image thumbnail'),
      'use_eapol_v1?': type('boolean').describe(
        'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
      ),
      'vlan_enabled?': type('boolean').describe('if vlan tagging is enabled'),
      'vlan_id?': type('number.integer >= 1 & number.integer <= 4094 | null'),
      'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
        .array()
        .describe('list of VLAN ids'),
      'vlan_pooling?': type('boolean').describe(
        'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
      ),
      'wlan_limit_down?': type('number.integer').describe('kbps'),
      'wlan_limit_down_enabled?': type('boolean').describe(
        'if downlink limiting for whole wlan is enabled',
      ),
      'wlan_limit_up?': type('number.integer').describe('kbps'),
      'wlan_limit_up_enabled?': type('boolean').describe(
        'if uplink limiting for whole wlan is enabled',
      ),
      'wxtag_ids?': type('string.uuid[] | null').describe('list of wxtag_ids'),
      'wxtunnel_id?': type('string | null').describe(
        'when `interface`=`wxtunnel`, id of the WXLAN Tunnel',
      ),
      'wxtunnel_remote_id?': type('string | null').describe(
        'when `interface`=`wxtunnel`, remote tunnel identifier',
      ),
    }),
  )
  .output(WlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWlansDerived = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/wlans/derived',
    tags: ['Orgs Wlans'],
    summary: 'getOrgWlanDerived',
    description: 'Get Org WLAN Derived',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'resolve?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(WlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWlansWlanId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/wlans/{wlan_id}',
    tags: ['Orgs Wlans'],
    summary: 'getOrgWLAN',
    description: 'Get Org Wlan Detail',
  })
  .input(type({ org_id: type('string.uuid'), wlan_id: type('string.uuid') }))
  .output(type(WlanSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdWlansWlanId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/wlans/{wlan_id}',
    tags: ['Orgs Wlans'],
    summary: 'updateOrgWlan',
    description: 'Update Org Wlan',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      wlan_id: type('string.uuid'),
      'acct_interim_interval?': type('number.integer >= 0 & number.integer <= 65535').describe(
        'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
      ),
      'acct_servers?': type(AcctServerSchema)
        .array()
        .describe(
          'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
        ),
      'airwatch?': WlanAirwatchSchema,
      'allow_ipv6_ndp?': type('boolean').describe(
        'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
      ),
      'allow_mdns?': type('boolean').describe(
        'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
      ),
      'allow_ssdp?': type('boolean').describe(
        'only applicable when `limit_bcast`==`tru`e, which allows SSDP',
      ),
      'ap_ids?': type('string.uuid[] | null').describe('list of device ids'),
      'app_limit?': type({
        'apps?': type({}).describe(
          'map from app key to bandwidth in kbps. app key defined in Get Application List',
        ),
        'enabled?': 'boolean',
        'wxtag_ids?': type({}).describe(
          'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps',
        ),
      }).describe('bandwidth limiting for apps (applies to up/down)'),
      'app_qos?': WlanAppQosSchema,
      'apply_to?': type("'site' | 'wxtags' | 'aps' | null"),
      'arp_filter?': type('boolean').describe('whether to enable smart arp filter'),
      'auth?': WlanAuthSchema,
      'auth_server_selection?': type("'ordered' | 'unordered' | null").describe(
        'When ordered, AP will prefer and go back to the first server if possible',
      ),
      'auth_servers?': type(AuthServerSchema)
        .array()
        .describe(
          'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
        ),
      'auth_servers_nas_id?': type('string | null').describe(
        'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
      ),
      'auth_servers_nas_ip?': type('string | null').describe('optional, NAS-IP-ADDRESS to use'),
      'auth_servers_retries?': type('number.integer').describe('radius auth session retries'),
      'auth_servers_timeout?': type('number.integer').describe('radius auth session timeout'),
      'band?': type('string').describe(
        '`band` is deprecated and kept for backward compability. Use bands instead',
      ),
      'band_steer?': type('boolean').describe(
        'whether to enable band_steering, this works only when band==both',
      ),
      'band_steer_force_band5?': type('boolean').describe(
        'force dual-band capable client to connect to 5G',
      ),
      'bands?': type("'24' | '5' | '6'")
        .array()
        .describe('list of radios that the wlan should apply to'),
      'block_blacklist_clients?': type('boolean').describe(
        'whether to block the clients in the blacklist (up to first 256 macs)',
      ),
      'bonjour?': WlanBonjourSchema,
      'cisco_cwa?': WlanCiscoCwaSchema,
      'client_limit_down?': type('number.integer').describe('kbps'),
      'client_limit_down_enabled?': type('boolean').describe(
        'if downlink limiting per-client is enabled',
      ),
      'client_limit_up?': type('number.integer').describe('kbps'),
      'client_limit_up_enabled?': type('boolean').describe(
        'if uplink limiting per-client is enabled',
      ),
      'coa_servers?': type(type(CoaServerSchema).array())
        .or('null')
        .describe('list of COA (change of authorization) servers, optional'),
      'created_time?': type('number'),
      'disable_11ax?': type('boolean').describe('some old WLAN drivers may not be compatible'),
      'disable_ht_vht_rates?': type('boolean').describe('to disable ht or vht rates'),
      'disable_uapsd?': type('boolean').describe('whether to disable U-APSD'),
      'disable_v1_roam_notify?': type('boolean').describe(
        'disable sending v2 roam notification messages',
      ),
      'disable_v2_roam_notify?': type('boolean').describe(
        'disable sending v2 roam notification messages',
      ),
      'disable_wmm?': type('boolean').describe('whether to disable WMM'),
      'dns_server_rewrite?': type(
        type({
          'enabled?': 'boolean',
          'radius_groups?': type({}).describe(
            'map between radius_group and the desired DNS server (IPv4 only)',
          ),
        }),
      )
        .or('null')
        .describe(
          'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
        ),
      'dtim?': type('number.integer'),
      'dynamic_psk?': type(
        type({
          'default_psk?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
            .describe('default PSK to use if cloud WLC is not available, 8-63 characters'),
          'default_vlan_id?': 'number.integer | null',
          'enabled?': 'boolean',
          'source?': "'radius' | 'cloud_psks'",
          'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null').array(),
        }),
      )
        .or('null')
        .describe(
          'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
        ),
      'dynamic_vlan?': type(
        type({
          'default_vlan_id?': type('number.integer >= 1 & number.integer <= 4094 | null').describe(
            'vlan_id to use when there’s no match from RADIUS',
          ),
          'enabled?': type('boolean').describe('whether to enable dynamic vlan'),
          'local_vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
            .array()
            .describe('vlan_ids to be locally bridged'),
          'type?': type("'standard' | 'airespace-interface-name' | null").describe(
            'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
          ),
          'vlans?': type({ '[string]': 'string' }).describe(
            'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
          ),
        }),
      )
        .or('null')
        .describe('for 802.1x'),
      'enable_local_keycaching?': type('boolean').describe('enable AP-AP keycaching via multicast'),
      'enable_wireless_bridging?': type('boolean').describe(
        'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
      ),
      'enabled?': type('boolean').describe('if this wlan is enabled'),
      'for_site?': type('boolean'),
      'hide_ssid?': type('boolean').describe('whether to hide SSID in beacon'),
      'hostname_ie?': type('boolean').describe(
        'include hostname inside IE in AP beacons / probe responses',
      ),
      'hotspot20?': WlanHotspot20Schema,
      'id?': type('string.uuid'),
      'interface?': type(
        "'all' | 'eth0' | 'eth1' | 'eth2' | 'eth3' | 'wxtunnel' | 'mxtunnel' | 'site_mxedge'",
      ).describe('where this WLAN will be connected to'),
      'isolation?': type('boolean').describe('whether to allow clients to talk to each other'),
      'l2_isolation?': type('boolean').describe(
        'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
      ),
      'legacy_overds?': type('boolean').describe(
        'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
      ),
      'limit_bcast?': type('boolean').describe(
        'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
      ),
      'limit_probe_response?': type('boolean').describe(
        'limit probe response base on some heuristic rules',
      ),
      'max_idletime?': type('number.integer >= 60 & number.integer <= 86400').describe(
        'max idle time in seconds',
      ),
      'mist_nac?': type({
        'enabled?': type('boolean').describe(
          'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
        ),
      }),
      'modified_time?': type('number'),
      'msp_id?': type('string.uuid'),
      'mxtunnel?': type({}).describe(
        'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
      ),
      'mxtunnel_id?': type('string.uuid | null').describe(
        'when `interface`=`mxtunnel`, id of the Mist Tunnel',
      ),
      'mxtunnel_name?': type('string | null').describe(
        'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
      ),
      'no_static_dns?': type('boolean').describe(
        'whether to only allow client to use DNS that we’ve learned from DHCP response',
      ),
      'no_static_ip?': type('boolean').describe(
        'whether to only allow client that we’ve learned from DHCP exchange to talk',
      ),
      'portal?': WlanPortalSchema,
      'portal_allowed_hostnames?': type('string[]').describe(
        'list of hostnames without http(s):// (matched by substring)',
      ),
      'portal_allowed_subnets?': type('string[]').describe('list of CIDRs'),
      'portal_api_secret?': type('string | null').describe(
        'api secret (auto-generated) that can be used to sign guest authorization requests',
      ),
      'portal_denied_hostnames?': type('string[]').describe(
        'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
      ),
      'portal_image?': type('string.url | null').describe('Url of portal background image'),
      'portal_sso_url?': type('string | null'),
      'portal_template_url?': type('string | null').describe(
        'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
      ),
      'qos?': type({
        'class?': "'background' | 'best_effort' | 'video' | 'voice'",
        'overwrite?': type('boolean').describe('whether to overwrite QoS'),
      }),
      'radsec?': RadsecSchema,
      'rateset?': type({ '5?': WlanDataratesSchema, '24?': WlanDataratesSchema }),
      'roam_mode?': type("'none' | 'NONE' | 'OKC' | '11r' | null"),
      'schedule?': type({
        'enabled?': 'boolean',
        'hours?': type({}).describe(
          'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
        ),
      }).describe('WLAN operating schedule, default is disabled'),
      'site_id?': type('string.uuid'),
      'sle_excluded?': type('boolean').describe('whether to exclude this WLAN from SLE metrics'),
      ssid: type('string').describe('the name of the SSID'),
      'template_id?': type('string.uuid | null'),
      'thumbnail?': type('string.url | null').describe('Url of portal background image thumbnail'),
      'use_eapol_v1?': type('boolean').describe(
        'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
      ),
      'vlan_enabled?': type('boolean').describe('if vlan tagging is enabled'),
      'vlan_id?': type('number.integer >= 1 & number.integer <= 4094 | null'),
      'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
        .array()
        .describe('list of VLAN ids'),
      'vlan_pooling?': type('boolean').describe(
        'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
      ),
      'wlan_limit_down?': type('number.integer').describe('kbps'),
      'wlan_limit_down_enabled?': type('boolean').describe(
        'if downlink limiting for whole wlan is enabled',
      ),
      'wlan_limit_up?': type('number.integer').describe('kbps'),
      'wlan_limit_up_enabled?': type('boolean').describe(
        'if uplink limiting for whole wlan is enabled',
      ),
      'wxtag_ids?': type('string.uuid[] | null').describe('list of wxtag_ids'),
      'wxtunnel_id?': type('string | null').describe(
        'when `interface`=`wxtunnel`, id of the WXLAN Tunnel',
      ),
      'wxtunnel_remote_id?': type('string | null').describe(
        'when `interface`=`wxtunnel`, remote tunnel identifier',
      ),
    }),
  )
  .output(WlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdWlansWlanId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/wlans/{wlan_id}',
    tags: ['Orgs Wlans'],
    summary: 'deleteOrgWlan',
    description: 'Delete Org WLAN',
  })
  .input(type({ org_id: type('string.uuid'), wlan_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdWlansWlanIdPortalImage = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/wlans/{wlan_id}/portal_image',
    tags: ['Orgs Wlans'],
    summary: 'uploadOrgWlanPortalImage',
    description: 'Upload Org WLAN Portal Image',
  })
  .input(type({ org_id: type('string.uuid'), wlan_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdWlansWlanIdPortalImage = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/wlans/{wlan_id}/portal_image',
    tags: ['Orgs Wlans'],
    summary: 'deleteOrgWlanPortalImage',
    description: 'Delete Org WLAN Portal Image',
  })
  .input(type({ org_id: type('string.uuid'), wlan_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdWlansWlanIdPortalTemplate = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/wlans/{wlan_id}/portal_template',
    tags: ['Orgs Wlans'],
    summary: 'updateOrgWlanPortalTemplate',
    description: 'Update Org WLAN Portal Template',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      wlan_id: type('string.uuid'),
      'accessCodeAlternateEmail?': type('string').describe(
        '“Please provide valid alternate email”',
      ),
      'alignment?': type('string').describe('defines alignment on portal. “left” is default.'),
      'authButtonAmazon?': type('string').describe('label for Amazon auth button'),
      'authButtonAzure?': type('string').describe('label for Azure auth button'),
      'authButtonEmail?': type('string').describe('label for Email auth button'),
      'authButtonFacebook?': type('string').describe('label for Facebook auth button'),
      'authButtonGoogle?': type('string').describe('label for Google auth button'),
      'authButtonMicrosoft?': type('string').describe('label for Microsoft auth button'),
      'authButtonPassphrase?': type('string').describe('label for passphrase auth button'),
      'authButtonSms?': type('string').describe('label for SMS auth button'),
      'authButtonSponsor?': type('string').describe('label for Sponsor auth button'),
      'authLabel?': type('string').describe('“Connect to WiFi with”'),
      'backLink?': type('string').describe('label of the link to go back to /logon'),
      'color?': type('string').describe('“#1074bc”'),
      'colorDark?': type('string').describe('“#0b5183”'),
      'colorLight?': type('string').describe('“#3589c6”'),
      'company?': type('boolean').describe('whether company field is required'),
      'companyError?': type('string').describe('error message when company not provided'),
      'companyLabel?': type('string').describe('label of company field'),
      'email?': type('boolean').describe('whether email field is required'),
      'emailAccessDomainError?': type('string').describe(
        'error message when a user has valid social login but doesn’t match specified email domains.',
      ),
      'emailCancel?': type('string').describe(
        'Label for cancel confirmation code submission using email auth',
      ),
      'emailCodeCancel?': type('string'),
      'emailCodeError?': type('string').describe('“Please provide valid alternate email”'),
      'emailCodeFieldLabel?': type('string').describe('“Confirmation Code”'),
      'emailCodeMessage?': type('string').describe(
        '“Enter the access number that was sent to your email address.”',
      ),
      'emailCodeSubmit?': type('string').describe('“Sign In'),
      'emailCodeTitle?': type('string').describe('“Access Code”'),
      'emailError?': type('string').describe('error message when email not provided'),
      'emailFieldLabel?': type('string').describe('“Enter your email address”'),
      'emailLabel?': type('string').describe('label of email field'),
      'emailMessage?': type('string').describe(
        '“We will email you an authentication code which you can use to connect to the WiFi network.”',
      ),
      'emailSubmit?': type('string').describe(
        'Label for confirmation code submit button using email auth',
      ),
      'emailTitle?': type('string').describe('“Sign in with Email”'),
      'field1?': type('boolean').describe('whether to ask field1'),
      'field1Error?': type('string').describe('error message when field1 not provided'),
      'field1Label?': type('string').describe('label of field1'),
      'field1Required?': type('boolean').describe('whether field1 is required field'),
      'field2?': type('boolean').describe('whether to ask field2'),
      'field2Error?': type('string').describe('error message when field2 not provided'),
      'field2Label?': type('string').describe('label of field2'),
      'field2Required?': type('boolean').describe('whether field2 is required field'),
      'field3?': type('boolean').describe('whether to ask field3'),
      'field3Error?': type('string').describe('error message when field3 not provided'),
      'field3Label?': type('string').describe('label of field3'),
      'field3Required?': type('boolean').describe('whether field3 is required field'),
      'field4?': type('boolean').describe('whether to ask field4'),
      'field4Error?': type('string').describe('error message when field4 not provided'),
      'field4Label?': type('string').describe('label of field4'),
      'field4Required?': type('boolean').describe('whether field4 is required field'),
      'message?': type('string').describe('“Please enjoy the complimentary Wifi”'),
      'name?': type('boolean').describe('whether name field is required'),
      'nameError?': type('string').describe('error message when name not provided'),
      'nameLabel?': type('string').describe('label of name field'),
      'optout?': type('boolean').describe(
        'whether to display “Do Not Store My Personal Information”',
      ),
      'optoutLabel?': type('string').describe('label for “Do Not Store My Personal Information”'),
      pageTitle: type('string').describe('“Welcome”'),
      'passphraseCancel?': type('string').describe('“Cancel”'),
      'passphraseError?': type('string').describe(
        'error message when invalid passphrase is provided',
      ),
      'passphraseLabel?': type('string').describe('Passphrase'),
      'passphraseMessage?': type('string').describe('“Login using passphrase”'),
      'passphraseSubmit?': type('string').describe('“Sign in”'),
      'passphraseTitle?': type('string').describe('Title for passphrase details page'),
      'poweredBy?': type('boolean').describe('whether to show “Powered by Mist”'),
      'requiredFieldLabel?': type('string').describe('label to denote required field'),
      'signInLabel?': type('string').describe('label of the button to /signin'),
      'smsCarrierDefault?': type('string').describe('“Please Select”'),
      'smsCarrierError?': type('string').describe('“Please select a mobile carrier”'),
      'smsCarrierFieldLabel?': type('string').describe('label for mobile carrier drop-down list'),
      'smsCodeCancel?': type('string').describe('Label for cancel confirmation code submission'),
      'smsCodeError?': type('string').describe('error message when confirmation code is invalid'),
      'smsCodeFieldLabel?': type('string').describe('“Confirmation Code”'),
      'smsCodeMessage?': type('string').describe('“Enter the confirmation code”'),
      'smsCodeSubmit?': type('string').describe('Label for confirmation code submit button'),
      'smsCodeTitle?': type('string').describe('“Access Code”'),
      'smsCountryFieldLabel?': type('string').describe('“Country Code”'),
      'smsCountryFormat?': type('string').describe('“+1”'),
      'smsHaveAccessCode?': type('string').describe(
        'Label for checkbox to specify that the user has access code',
      ),
      'smsMessageFormat?': type('string').describe(
        'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
      ),
      'smsNumberCancel?': type('string').describe(
        'label for canceling mobile details for SMS auth',
      ),
      'smsNumberError?': type('string').describe('“Invalid Mobile Number”'),
      'smsNumberFieldLabel?': type('string').describe('label for field to provide mobile number'),
      'smsNumberFormat?': type('string').describe('“2125551212 (digits only)”'),
      'smsNumberMessage?': type('string').describe(
        '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
      ),
      'smsNumberSubmit?': type('string').describe('label for submit button for code generation'),
      'smsNumberTitle?': type('string').describe('Title for phone number details'),
      'smsUsernameFormat?': type('string').describe('“username”'),
      'smsValidityDuration?': type('number.integer').describe(
        'how long confirmation code should be considered valid (in minutes)',
      ),
      'sponsorBackLink?': type('string').describe('“Go back and edit request form”'),
      'sponsorCancel?': type('string').describe('“Cancel”'),
      'sponsorEmail?': type('string').describe('label for Sponsor Email'),
      'sponsorEmailError?': type('string').describe('“Please provide valid sponsor email”'),
      'sponsorEmailTemplate?': type('string').describe(
        'html template to replace/override default sponsor email template\n\nSponsor Email Template supports following template variables: \n * `approve_url`: Renders URL to approve the request; optionally &minutes=N query param can be appended to change the Authorization period of the guest, where N is a valid integer denoting number of minutes a guest remains authorized\n * `deny_url`: Renders URL to reject the request\n * `guest_email`: Renders Email ID of the guest\n * `guest_name`: Renders Name of the guest\n * `field1`: Renders value of the Custom Field 1\n * `field2`: Renders value of the Custom Field 2\n * `sponsor_link_validity_duration`: Renders validity time of the request (i.e. Approve/Deny URL)\n * `auth_expire_minutes`: Renders Wlan-level configured Guest Authorization Expiration time period (in minutes), If not configured then default (1 day in minutes)\n',
      ),
      'sponsorInfoApproved?': type('string').describe('“Your request was approved by”'),
      'sponsorInfoDenied?': type('string').describe('“Your request was denied by”'),
      'sponsorInfoPending?': type('string').describe('“Your notification has been sent to”'),
      'sponsorName?': type('string').describe('label for Sponsor Name'),
      'sponsorNameError?': type('string').describe('“Please provide sponsor’s name”'),
      'sponsorNotePending?': type('string').describe('“Please wait for them to acknowledge.”'),
      'sponsorRequestAccess?': type('string').describe(
        '‘submit button label request Wifi Access and notify sponsor about guest request',
      ),
      'sponsorSelectEmail?': type('string').describe('“Select Sponsor”'),
      'sponsorStatusApproved?': type('string').describe(
        'text to display if sponsor approves request',
      ),
      'sponsorStatusDenied?': type('string').describe(
        'text to display when sponsor denies request',
      ),
      'sponsorStatusPending?': type('string').describe(
        'text to display if request is still pending',
      ),
      'sponsorSubmit?': type('string').describe(
        'submit button label to notify sponsor about guest request',
      ),
      'sponsorsError?': type('string').describe('“Please select a sponsor”'),
      'sponsorsInfoApproved?': type('string').describe('“Your request was approved”'),
      'sponsorsInfoDenied?': type('string').describe('“Your request was denied”'),
      'sponsorsInfoPending?': type('string').describe(
        '“Your notification has been sent to the sponsors”',
      ),
      'tos?': type('boolean'),
      'tosAcceptLabel?': type('string').describe('prefix of the label of the link to go to /tos'),
      'tosError?': type('string').describe('error message when tos not accepted'),
      'tosLink?': type('string').describe('label of the link to go to /tos'),
      'tosText?': type('string').describe('text of the Terms of Service'),
    }),
  )
  .output(PortalTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWxrules = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/wxrules',
    tags: ['Orgs WxRules'],
    summary: 'getOrgWxRules',
    description: 'Get Org WxRules',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(WxlanRuleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdWxrules = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/wxrules',
    tags: ['Orgs WxRules'],
    summary: 'createOrgWxRule',
    description: 'Create Org WxRule',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'action?': type("'allow' | 'block'").describe('type of action, allow / block'),
      'blocked_apps?': type('string[]').describe(
        'blocked apps (always blocking, ignoring action), the key of Get Application List',
      ),
      'created_time?': type('number'),
      'dst_allow_wxtags?': type('string[]').describe(
        'tag list to indicate these tags are allowed access',
      ),
      'dst_deny_wxtags?': type('string[]').describe(
        'tag list to indicate these tags are blocked access',
      ),
      'enabled?': type('boolean'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      order: type('number').describe(
        'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
      ),
      'site_id?': type('string.uuid'),
      src_wxtags: type('string[]').describe('tag list to determine if this rule would match'),
    }),
  )
  .output(WxlanRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWxrulesDerived = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/wxrules/derived',
    tags: ['Orgs WxRules'],
    summary: 'getOrgWxRulesDerived',
    description: 'Get Derived Org WxRule',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(WxlanRuleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWxrulesWxrulesId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/wxrules/{wxrules_id}',
    tags: ['Orgs WxRules'],
    summary: 'getOrgWxRule',
    description: 'Get Org WxRule Details',
  })
  .input(type({ org_id: type('string.uuid'), wxrules_id: type('string.uuid') }))
  .output(WxlanRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdWxrulesWxrulesId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/wxrules/{wxrules_id}',
    tags: ['Orgs WxRules'],
    summary: 'updateOrgWxRule',
    description: 'Update Org WxRule',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      wxrules_id: type('string.uuid'),
      'action?': type("'allow' | 'block'").describe('type of action, allow / block'),
      'blocked_apps?': type('string[]').describe(
        'blocked apps (always blocking, ignoring action), the key of Get Application List',
      ),
      'created_time?': type('number'),
      'dst_allow_wxtags?': type('string[]').describe(
        'tag list to indicate these tags are allowed access',
      ),
      'dst_deny_wxtags?': type('string[]').describe(
        'tag list to indicate these tags are blocked access',
      ),
      'enabled?': type('boolean'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      order: type('number').describe(
        'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
      ),
      'site_id?': type('string.uuid'),
      src_wxtags: type('string[]').describe('tag list to determine if this rule would match'),
    }),
  )
  .output(WxlanRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdWxrulesWxrulesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/wxrules/{wxrules_id}',
    tags: ['Orgs WxRules'],
    summary: 'deleteOrgWxRule',
    description: 'Delete Org WxRule',
  })
  .input(type({ org_id: type('string.uuid'), wxrules_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWxtags = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/wxtags',
    tags: ['Orgs WxTags'],
    summary: 'getOrgWxTags',
    description: 'Get WxLAN Tags',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(WxlanTagSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdWxtags = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/wxtags',
    tags: ['Orgs WxTags'],
    summary: 'createOrgWxTag',
    description: 'Create WxLAN Tag',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'last_ips?': type('string[]'),
      'mac?': type('string | null'),
      'match?': type(
        "'ap_id' | 'app' | 'asset_mac' | 'client_mac' | 'hostname' | 'ip_range_subnet' | 'port' | 'radius_attr' | 'radius_group' | 'radius_username' | 'wlan_id' | 'psk_name' | 'psk_rule'",
      ).or('null'),
      'modified_time?': type('number'),
      name: type('string').describe('The name'),
      'op?': type("'in' | 'not_in'"),
      'resource_mac?': type('string | null'),
      'services?': type('string[]'),
      'site_id?': type('string.uuid'),
      'specs?': type(
        type({
          'port_range?': type('string').describe('matched dst port, "0" means any'),
          'protocol?': type('string').describe(
            'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
          ),
          'subnets?': type('string[]').describe('matched dst subnet'),
        }),
      ).array(),
      'subnet?': type('string'),
      type: type("'match' | 'client' | 'resource' | 'subnet' | 'spec'"),
      'values?': type('string[]').describe('list of values to match'),
    }),
  )
  .output(WxlanTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWxtagsApps = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/wxtags/apps',
    tags: ['Orgs WxTags'],
    summary: 'getOrgApplicationList',
    description: 'Get Application List',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(
    type(type(type({ group: 'string', key: 'string', name: 'string' })).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWxtagsWxtagId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/wxtags/{wxtag_id}',
    tags: ['Orgs WxTags'],
    summary: 'getOrgWxTag',
    description: 'Get WxLAN Tag Details',
  })
  .input(type({ org_id: type('string.uuid'), wxtag_id: type('string.uuid') }))
  .output(WxlanTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdWxtagsWxtagId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/wxtags/{wxtag_id}',
    tags: ['Orgs WxTags'],
    summary: 'updateOrgWxTag',
    description: 'Update WxLAN Tag',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      wxtag_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'last_ips?': type('string[]'),
      'mac?': type('string | null'),
      'match?': type(
        "'ap_id' | 'app' | 'asset_mac' | 'client_mac' | 'hostname' | 'ip_range_subnet' | 'port' | 'radius_attr' | 'radius_group' | 'radius_username' | 'wlan_id' | 'psk_name' | 'psk_rule'",
      ).or('null'),
      'modified_time?': type('number'),
      name: type('string').describe('The name'),
      'op?': type("'in' | 'not_in'"),
      'resource_mac?': type('string | null'),
      'services?': type('string[]'),
      'site_id?': type('string.uuid'),
      'specs?': type(
        type({
          'port_range?': type('string').describe('matched dst port, "0" means any'),
          'protocol?': type('string').describe(
            'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
          ),
          'subnets?': type('string[]').describe('matched dst subnet'),
        }),
      ).array(),
      'subnet?': type('string'),
      type: type("'match' | 'client' | 'resource' | 'subnet' | 'spec'"),
      'values?': type('string[]').describe('list of values to match'),
    }),
  )
  .output(WxlanTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdWxtagsWxtagId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/wxtags/{wxtag_id}',
    tags: ['Orgs WxTags'],
    summary: 'deleteOrgWxTag',
    description: 'Delete WxLAN Tag',
  })
  .input(type({ org_id: type('string.uuid'), wxtag_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWxtagsWxtagIdClients = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/wxtags/{wxtag_id}/clients',
    tags: ['Orgs WxTags'],
    summary: 'getOrgCurrentMatchingClientsOfAWxTag',
    description: 'Get Current Matching Clients of a WXLAN Tag',
  })
  .input(type({ org_id: type('string.uuid'), wxtag_id: type('string.uuid') }))
  .output(
    type(type(type({ mac: 'string', since: 'number' })).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWxtunnels = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/wxtunnels',
    tags: ['Orgs WxTunnels'],
    summary: 'getOrgWxTunnels',
    description: 'Get Org WxLAN Tunnels',
  })
  .input(type({ org_id: type('string.uuid') }))
  .output(type(type(WxlanTunnelSchema).array()).and(type('unknown[] >= 0')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrgsOrgIdWxtunnels = os
  .route({
    method: 'POST',
    path: '/api/v1/orgs/{org_id}/wxtunnels',
    tags: ['Orgs WxTunnels'],
    summary: 'createOrgWxTunnel',
    description: 'Create Org WxAN Tunnel',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      'created_time?': type('number'),
      'dmvpn?': type({
        'enabled?': type('boolean').describe('whether DMVPN is enabled'),
        'holding_time?': type('number.integer').describe(
          'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
        ),
        'host_routes?': type('string[]').describe(
          'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
        ),
      }).describe('Dynamic Multipoint VPN configurations'),
      'for_mgmt?': type('boolean').describe(
        'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
      ),
      'for_site?': type('boolean'),
      'hello_interval?': type('number.integer >= 1 & number.integer <= 300').describe(
        'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
      ),
      'hello_retries?': type('number.integer >= 2 & number.integer <= 30'),
      'hostname?': type('string').describe(
        'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
      ),
      'id?': type('string.uuid'),
      'ipsec?': type({
        'enabled?': type('boolean').describe('whether ipsec is enabled, requires DMVPN be enabled'),
        psk: type('string').describe('ipsec pre-shared key'),
      }).describe('IPSec-related configurations; requires DMVPN be enabled'),
      'is_static?': type('boolean').describe(
        'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
      ),
      'modified_time?': type('number'),
      'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
        '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
      ),
      name: type('string').describe('The name of the tunnel'),
      'peers?': type('string[]').describe('list of remote peers’ IP or hostname'),
      'router_id?': type('string').describe(
        'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
      ),
      'secret?': type('string').describe('secret, ‘’ if no auth is used'),
      'sessions?': type(
        type(
          type({
            'ap_as_session_id?': type('string').describe(
              'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
            ),
            'comment?': type('string').describe(
              'optional, user-specified string for display purpose',
            ),
            'enable_cookie?': 'boolean',
            'ethertype?': "'ethernet' | 'vlan'",
            'local_session_id?': type(
              'number.integer >= 1 & number.integer <= 4294967295',
            ).describe('1-4294967295'),
            'pseudo_802.1ad_enabled?': type('boolean').describe(
              'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
            ),
            'remote_id?': type('string').describe(
              'remote-id of the session, has to be unique in the same tunnel',
            ),
            'remote_session_id?': type(
              'number.integer >= 1 & number.integer <= 4294967295',
            ).describe('1-4294967295'),
            'use_ap_as_session_ids?': type('boolean').describe(
              'whether to use AP (last 4 bytes of MAC currently) as session ids',
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(
          'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
        ),
      'site_id?': type('string.uuid'),
      'udp_port?': type('number.integer').describe('udp port if `use_udp`==`true`'),
      'use_udp?': type('boolean').describe(
        'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
      ),
    }),
  )
  .output(WxlanTunnelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrgsOrgIdWxtunnelsWxtunnelId = os
  .route({
    method: 'GET',
    path: '/api/v1/orgs/{org_id}/wxtunnels/{wxtunnel_id}',
    tags: ['Orgs WxTunnels'],
    summary: 'getOrgWxTunnel',
    description: 'Get Org WxLAN Tunnel Details',
  })
  .input(type({ org_id: type('string.uuid'), wxtunnel_id: type('string.uuid') }))
  .output(WxlanTunnelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrgsOrgIdWxtunnelsWxtunnelId = os
  .route({
    method: 'PUT',
    path: '/api/v1/orgs/{org_id}/wxtunnels/{wxtunnel_id}',
    tags: ['Orgs WxTunnels'],
    summary: 'updateOrgWxTunnel',
    description: 'Update Org WxLAN Tunnel',
  })
  .input(
    type({
      org_id: type('string.uuid'),
      wxtunnel_id: type('string.uuid'),
      'created_time?': type('number'),
      'dmvpn?': type({
        'enabled?': type('boolean').describe('whether DMVPN is enabled'),
        'holding_time?': type('number.integer').describe(
          'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
        ),
        'host_routes?': type('string[]').describe(
          'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
        ),
      }).describe('Dynamic Multipoint VPN configurations'),
      'for_mgmt?': type('boolean').describe(
        'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
      ),
      'for_site?': type('boolean'),
      'hello_interval?': type('number.integer >= 1 & number.integer <= 300').describe(
        'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
      ),
      'hello_retries?': type('number.integer >= 2 & number.integer <= 30'),
      'hostname?': type('string').describe(
        'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
      ),
      'id?': type('string.uuid'),
      'ipsec?': type({
        'enabled?': type('boolean').describe('whether ipsec is enabled, requires DMVPN be enabled'),
        psk: type('string').describe('ipsec pre-shared key'),
      }).describe('IPSec-related configurations; requires DMVPN be enabled'),
      'is_static?': type('boolean').describe(
        'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
      ),
      'modified_time?': type('number'),
      'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
        '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
      ),
      name: type('string').describe('The name of the tunnel'),
      'peers?': type('string[]').describe('list of remote peers’ IP or hostname'),
      'router_id?': type('string').describe(
        'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
      ),
      'secret?': type('string').describe('secret, ‘’ if no auth is used'),
      'sessions?': type(
        type(
          type({
            'ap_as_session_id?': type('string').describe(
              'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
            ),
            'comment?': type('string').describe(
              'optional, user-specified string for display purpose',
            ),
            'enable_cookie?': 'boolean',
            'ethertype?': "'ethernet' | 'vlan'",
            'local_session_id?': type(
              'number.integer >= 1 & number.integer <= 4294967295',
            ).describe('1-4294967295'),
            'pseudo_802.1ad_enabled?': type('boolean').describe(
              'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
            ),
            'remote_id?': type('string').describe(
              'remote-id of the session, has to be unique in the same tunnel',
            ),
            'remote_session_id?': type(
              'number.integer >= 1 & number.integer <= 4294967295',
            ).describe('1-4294967295'),
            'use_ap_as_session_ids?': type('boolean').describe(
              'whether to use AP (last 4 bytes of MAC currently) as session ids',
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(
          'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
        ),
      'site_id?': type('string.uuid'),
      'udp_port?': type('number.integer').describe('udp port if `use_udp`==`true`'),
      'use_udp?': type('boolean').describe(
        'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
      ),
    }),
  )
  .output(WxlanTunnelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrgsOrgIdWxtunnelsWxtunnelId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/orgs/{org_id}/wxtunnels/{wxtunnel_id}',
    tags: ['Orgs WxTunnels'],
    summary: 'deleteOrgWxTunnel',
    description: 'Delete Org WxLAN Tunnel',
  })
  .input(type({ org_id: type('string.uuid'), wxtunnel_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Recover = os
  .route({
    method: 'POST',
    path: '/api/v1/recover',
    tags: ['Self'],
    summary: 'recoverPassword',
    description:
      'Recover Password\nAn email will also be sent to the user with a link to https://manage.mist.com/verify/recover?token=:token',
  })
  .input(type({ email: 'string', recaptcha: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RecoverVerifyToken = os
  .route({
    method: 'POST',
    path: '/api/v1/recover/verify/{token}',
    tags: ['Self'],
    summary: 'verifyRecoverPasssword',
    description:
      'Verify Recover Password\nWith correct verification, the user will be authenticated. UI can then prompt for new password',
  })
  .input(type({ token: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Register = os
  .route({
    method: 'POST',
    path: '/api/v1/register',
    tags: ['Admin'],
    summary: 'registerNewAdmin',
    description:
      'Register a new admin and his/her org\nAn email will also be sent to the user with a link to https://manage.mist.com/verify/register?token=:token',
  })
  .input(
    type({
      'account_only?': type('boolean').describe('skip creating initial setup if true'),
      'allow_mist?': type('boolean').describe('whether to allow Mist to look at this org'),
      email: 'string',
      first_name: 'string',
      'invite_code?': type('string').describe('required initially'),
      last_name: 'string',
      org_name: 'string',
      password: 'string',
      recaptcha: 'string',
      'referer_invite_token?': type('string').describe(
        'the invite token to apply after account creation',
      ),
      'return_to?': type('string').describe('the url the user should be redirected back to'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RegisterVerifyToken = os
  .route({
    method: 'POST',
    path: '/api/v1/register/verify/{token}',
    tags: ['Admin'],
    summary: 'verifyRegistration',
    description: 'Verify registration',
  })
  .input(type({ token: type('string') }))
  .output(
    type({
      'detail?': 'string',
      'invite_not_applied?': 'boolean',
      'min_length?': 'number.integer',
      'return_to?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Self = os
  .route({
    method: 'GET',
    path: '/api/v1/self',
    tags: ['Self'],
    summary: 'getSelf',
    description: 'Get Account information',
  })
  .output(AdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1Self = os
  .route({
    method: 'PUT',
    path: '/api/v1/self',
    tags: ['Self'],
    summary: 'updateSelf',
    description: 'update Account Information',
  })
  .input(AdminSchema)
  .output(AdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Self = os
  .route({
    method: 'DELETE',
    path: '/api/v1/self',
    tags: ['Self'],
    summary: 'deleteSelf',
    description:
      'To delete ones account and every associated with it. The effects:\n\nthe account would be deleted\nany orphaned Org (that only has this account as admin) will be deleted\nalong with all data with Org (sites, wlans, devices) will be gone.',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SelfApitokens = os
  .route({
    method: 'GET',
    path: '/api/v1/self/apitokens',
    tags: ['API Token'],
    summary: 'getApiTokens',
    description: 'List Current API Tokens',
  })
  .output(type(ApitokenSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SelfApitokens = os
  .route({
    method: 'POST',
    path: '/api/v1/self/apitokens',
    tags: ['API Token'],
    summary: 'createApiToken',
    description: 'Create API Token\nNote that the key is only available during creation time.',
  })
  .input(type({ 'name?': 'string' }))
  .output(ApitokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SelfApitokensApitokenId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/self/apitokens/{apitoken_id}',
    tags: ['API Token'],
    summary: 'deleteApiToken',
    description: 'Delete an API Token',
  })
  .input(type({ apitoken_id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SelfLogs = os
  .route({
    method: 'GET',
    path: '/api/v1/self/logs',
    tags: ['Self'],
    summary: 'getSelfAuditLogs',
    description:
      'Audit logs records all administrative activities done by current admin across all orgs\n\nGet a list of change logs across all Orgs for current admin',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      page: 'number.integer',
      results: type(
        type(
          type({
            admin_id: 'string.uuid',
            admin_name: 'string',
            'after?': type({ auth: type({ type: 'string' }) }).describe(
              'field values after the change',
            ),
            'before?': type({ auth: type({ type: 'string' }) }).describe(
              'field values prior to the change',
            ),
            'for_site?': 'boolean',
            id: 'string.uuid',
            message: 'string',
            org_id: 'string.uuid',
            site_id: 'string.uuid',
            timestamp: 'number',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SelfOauthProvider = os
  .route({
    method: 'GET',
    path: '/api/v1/self/oauth/{provider}',
    tags: ['Login With OAuth2'],
    summary: 'getOAuth2UrlForLinking',
    description: 'Obtain Authorization URL for Linking',
  })
  .input(type({ provider: type('string'), 'forward?': type('string') }))
  .output(type({ authorization_url: 'string', linked: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SelfOauthProvider = os
  .route({
    method: 'POST',
    path: '/api/v1/self/oauth/{provider}',
    tags: ['Login With OAuth2'],
    summary: 'linkOAuth2MistAccount',
    description: 'Link Mist account with an OAuth2 Provider',
  })
  .input(type({ provider: type('string'), code: type('string') }))
  .output(type({ action: 'string', id: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SelfSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v1/self/subscriptions',
    tags: ['Self'],
    summary: 'getAlarmSubscriptions',
    description: 'Get all the subscriptions',
  })
  .output(
    type(type(type({ org_id: 'string.uuid' })).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SelfTwoFactorToken = os
  .route({
    method: 'GET',
    path: '/api/v1/self/two_factor/token',
    tags: ['Self'],
    summary: 'generateQrCodeForVerification',
    description: 'Generate QR code for verification',
  })
  .input(type({ 'by?': type("'qrcode'") }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SelfTwoFactorVerify = os
  .route({
    method: 'POST',
    path: '/api/v1/self/two_factor/verify',
    tags: ['Self'],
    summary: 'verifyTwoFactor',
    description:
      'Verify Two-factor (OTP)\n\nTo verify two-factor authentication by using a code generated by app (e.g. Google Authenticator, Authy) or by SMS. Upon successful verification, the otp_verified will be set to true if it hasn’t already been.',
    successDescription: 'Response when 2FA verification is successful',
  })
  .input(type({ two_factor: 'string' }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SelfUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/self/update',
    tags: ['Self'],
    summary: 'updateSelfEmail',
    description:
      'Change Email\nWe require the user to verify that they actually own the email address they intend to change it to.\n\nAfter the API call, the user will receive an email to the new email address with a link like https://manage.mist.com/verify/update?expire=:exp_time&email=:admin_email&token=:token\n\nUpon clicking the link, the user is provided with a login page to authenticate using existing credentials. After successful login, the email address of the user gets updated\n\n**Note**: The request parameter email can be used by UI to validate that the current session (if any) belongs to the admin or provide a login page (by pre-populating the email on login screen). UI can also use the request parameter expire to validate token expiry.',
  })
  .input(ModelObjectEmailSchema)
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SelfUpdateVerifyToken = os
  .route({
    method: 'GET',
    path: '/api/v1/self/update/verify/{token}',
    tags: ['Self'],
    summary: 'verifySelfEmail',
    description: 'Verify Email change',
    successDescription: 'With correct verification, the email address of the user will be updated',
  })
  .input(type({ token: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}',
    tags: ['Sites'],
    summary: 'getSiteInfo',
    description: 'Get Site Info',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}',
    tags: ['Sites'],
    summary: 'updateSiteInfo',
    description: 'Update Site Info',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      '?': type('string.uuid').describe('Site Template ID'),
      'address?': type('string').describe('full address of the site'),
      'alarmtemplate_id?': type('string.uuid | null').describe(
        'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
      ),
      'aptemplate_id?': type('string').describe('AP Template ID, used by APs'),
      'country_code?': type('string').describe(
        'country code for the site (for AP config generation), in two-character',
      ),
      'created_time?': type('number'),
      'gatewaytemplate_id?': type('string.uuid | null').describe(
        'Gateway Template ID, used by gateways',
      ),
      'id?': type('string.uuid'),
      'latlng?': type({
        'lat?': type('number').describe('latitude'),
        'lng?': type('number').describe('longitude'),
      }).describe('site location'),
      'modified_time?': type('number'),
      name: type('string'),
      'networktemplate_id?': type('string.uuid | null').describe(
        'Network Template ID, this takes precedence over Site Settings',
      ),
      'notes?': type('string').describe('optional, any notes about the site'),
      'org_id?': type('string.uuid'),
      'rftemplate_id?': type('string.uuid | null').describe(
        'RF Template ID, this takes precedence over Site Settings',
      ),
      'secpolicy_id?': type('string.uuid | null').describe('SecPolicy ID'),
      'sitegroup_ids?': type('string.uuid[]').describe('sitegroups this site belongs to'),
      'timezone?': type('string').describe('Timezone the site is at'),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}',
    tags: ['Sites'],
    summary: 'deleteSite',
    description: 'Delete Site',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdAlarmsAck = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/alarms/ack',
    tags: ['Sites Alarms'],
    summary: 'multiAckSiteAlarms',
    description: 'Ack multiple Site Alarms',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      alarm_ids: type('string.uuid[]'),
      'note?': type('string').describe('Some text note describing the intent'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdAlarmsAckAll = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/alarms/ack_all',
    tags: ['Sites Alarms'],
    summary: 'ackSiteAllAlarms',
    description:
      'Ack all Site Alarms\n\n**N.B.**: Batch size for multiple alarm ack and unack has to be less or or equal to 1000.',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'note?': type('string').describe('Some text note describing the intent'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdAlarmsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/alarms/count',
    tags: ['Sites Alarms'],
    summary: 'countSiteAlarms',
    description: 'Count Site Alarms',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type("'type' | 'acked' | 'severity' | 'group'"),
      'ack_admin_name?': type('string'),
      'acked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'type?': type('string'),
      'severity?': type('string'),
      'group?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdAlarmsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/alarms/search',
    tags: ['Sites Alarms'],
    summary: 'searchSiteAlarms',
    description: 'Search Site Alarms',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'type?': type('string'),
      'ack_admin_name?': type('string'),
      'acked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'severity?': type('string'),
      'group?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(AlarmSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdAlarmsUnack = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/alarms/unack',
    tags: ['Sites Alarms'],
    summary: 'multiUnackSiteAlarms',
    description: 'Unack multiple Site Alarms',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      alarm_ids: type('string.uuid[]'),
      'note?': type('string').describe('Some text note describing the intent'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdAlarmsUnackAll = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/alarms/unack_all',
    tags: ['Sites Alarms'],
    summary: 'unackSiteAllArlarms',
    description:
      'Unack all Site Alarms\n\n**N.B.**: Batch size for multiple alarm ack and unack has to be less or or equal to 1000.',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'note?': type('string').describe('Some text note describing the intent'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdAlarmsAlarmIdAck = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/alarms/{alarm_id}/ack',
    tags: ['Sites Alarms'],
    summary: 'ackSiteAlarm',
    description: 'Ack Site Alarm',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      alarm_id: type('string.uuid'),
      'note?': type('string').describe('Some text note describing the intent'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdAlarmsAlarmIdUnack = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/alarms/{alarm_id}/unack',
    tags: ['Sites Alarms'],
    summary: 'unackSiteAlarm',
    description: 'Unack Site Alarm',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      alarm_id: type('string.uuid'),
      'note?': type('string').describe('Some text note describing the intent'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdAnomalyClientClientMacMetric = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/anomaly/client/{client_mac}/{metric}',
    tags: ['Sites Anomaly'],
    summary: 'getSiteAnomalyEventsForClient',
    description: 'Get Client Anomaly Events',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      client_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      metric: type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      page: 'number.integer',
      results: type(type(AnomalySchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdAnomalyDeviceDeviceMacMetric = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/anomaly/device/{device_mac}/{metric}',
    tags: ['Sites Anomaly'],
    summary: 'getSiteAnomalyEventsforDevice',
    description: 'Get Device Anomaly Events',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      metric: type('string'),
      device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      page: 'number.integer',
      results: type(type(AnomalySchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdAnomalyMetric = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/anomaly/{metric}',
    tags: ['Sites Anomaly'],
    summary: 'getSiteAnomalyEvents',
    description: 'Get Site Anomaly Events',
  })
  .input(type({ site_id: type('string.uuid'), metric: type('string') }))
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      page: 'number.integer',
      results: type(type(AnomalySchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdApps = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/apps',
    tags: ['Sites Applications'],
    summary: 'getSiteApps',
    description: 'Get Application List',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(
    type(
      type(
        type({
          group: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          key: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          name: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdAssetfilters = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/assetfilters',
    tags: ['Sites Asset Filters'],
    summary: 'getSiteAssetFilters',
    description: 'Get Site Asset Filters',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(AssetFilterSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdAssetfilters = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/assetfilters',
    tags: ['Sites Asset Filters'],
    summary: 'createSiteAssetFilters',
    description: 'Create Site Asset Filter',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'ap_mac?': type('string'),
      'beam?': type('number.integer'),
      'created_time?': type('number'),
      'disasbled?': type('boolean').describe('whether the asset filter is disabled'),
      'eddystone_uid_namespace?': type('string').describe(
        'eddystone uid namespace used to filter assets',
      ),
      'eddystone_url?': type('string').describe('eddystone url used to filter assets'),
      'for_site?': type('boolean'),
      'ibeacon_major?': type('number.integer').describe(
        'ibeacon major value used to filter assets',
      ),
      'ibeacon_uuid?': type('string.uuid').describe('ibeacon uuid used to filter assets'),
      'id?': type('string.uuid'),
      'mfg_company_id?': type('number.integer').describe(
        'ble manufacturing-specific company-id used to filter assets',
      ),
      'modified_time?': type('number'),
      name: type('string'),
      'org_id?': type('string.uuid'),
      'rssi?': type('number.integer'),
      'service_uuid?': type('string.uuid').describe('ble service data uuid used to filter assets'),
    }),
  )
  .output(AssetFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdAssetfiltersAssetfilterId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/assetfilters/{assetfilter_id}',
    tags: ['Sites Asset Filters'],
    summary: 'getSiteAssetFilter',
    description: 'Get Site Asset Filter Details',
  })
  .input(type({ site_id: type('string.uuid'), assetfilter_id: type('string.uuid') }))
  .output(AssetFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdAssetfiltersAssetfilterId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/assetfilters/{assetfilter_id}',
    tags: ['Sites Asset Filters'],
    summary: 'updateSiteAssetFilter',
    description: 'Updates an existing BLE asset filter for the given site.',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      assetfilter_id: type('string.uuid'),
      'ap_mac?': type('string'),
      'beam?': type('number.integer'),
      'created_time?': type('number'),
      'disasbled?': type('boolean').describe('whether the asset filter is disabled'),
      'eddystone_uid_namespace?': type('string').describe(
        'eddystone uid namespace used to filter assets',
      ),
      'eddystone_url?': type('string').describe('eddystone url used to filter assets'),
      'for_site?': type('boolean'),
      'ibeacon_major?': type('number.integer').describe(
        'ibeacon major value used to filter assets',
      ),
      'ibeacon_uuid?': type('string.uuid').describe('ibeacon uuid used to filter assets'),
      'id?': type('string.uuid'),
      'mfg_company_id?': type('number.integer').describe(
        'ble manufacturing-specific company-id used to filter assets',
      ),
      'modified_time?': type('number'),
      name: type('string'),
      'org_id?': type('string.uuid'),
      'rssi?': type('number.integer'),
      'service_uuid?': type('string.uuid').describe('ble service data uuid used to filter assets'),
    }),
  )
  .output(AssetFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdAssetfiltersAssetfilterId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/assetfilters/{assetfilter_id}',
    tags: ['Sites Asset Filters'],
    summary: 'deleteSiteAssetFilter',
    description: 'Deletes an existing BLE asset filter for the given site.',
  })
  .input(type({ site_id: type('string.uuid'), assetfilter_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdAssets = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/assets',
    tags: ['Sites Assets'],
    summary: 'getSiteAssets',
    description: 'Get Site Assets',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(AssetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdAssets = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/assets',
    tags: ['Sites Assets'],
    summary: 'createSiteAsset',
    description: 'Create Site Asset',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      mac: type('string').describe('bluetooth MAC'),
      'map_id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string').describe('name / label of the device'),
      'org_id?': type('string.uuid'),
      'tag_id?': type('string.uuid'),
    }),
  )
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdAssetsImport = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/assets/import',
    tags: ['Sites Assets'],
    summary: 'importSiteAssets',
    description:
      'Impert Site Assets. \n\nIt can be done via a CSV file or a JSON payload.\n\n## CSV File Format\n```csv\nname,mac\n"asset_name",5c5b53010101\n``` ',
  })
  .input(type({ site_id: type('string.uuid'), 'upsert?': type("'True' | 'False'") }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdAssetsAssetId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/assets/{asset_id}',
    tags: ['Sites Assets'],
    summary: 'getSiteAsset',
    description: 'Get Site Asset Details',
  })
  .input(type({ site_id: type('string.uuid'), asset_id: type('string.uuid') }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdAssetsAssetId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/assets/{asset_id}',
    tags: ['Sites Assets'],
    summary: 'updateSiteAsset',
    description: 'Update Site Asset',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      asset_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      mac: type('string').describe('bluetooth MAC'),
      'map_id?': type('string.uuid'),
      'modified_time?': type('number'),
      name: type('string').describe('name / label of the device'),
      'org_id?': type('string.uuid'),
      'tag_id?': type('string.uuid'),
    }),
  )
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdAssetsAssetId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/assets/{asset_id}',
    tags: ['Sites Assets'],
    summary: 'deleteSiteAsset',
    description: 'Delete Site Asset',
  })
  .input(type({ site_id: type('string.uuid'), asset_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdBeacons = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/beacons',
    tags: ['Sites Beacons'],
    summary: 'getSiteBeacons',
    description: 'Get Site Beacons',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(type(BeaconSchema).array()).and(type('unknown[] >= 0')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdBeacons = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/beacons',
    tags: ['Sites Beacons'],
    summary: 'createSiteBeacon',
    description: 'Create Site Beacon',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'created_time?': type('number'),
      'eddystone_instance?': type('string').describe(
        'Eddystone-UID instance (6 bytes) in hexstring format',
      ),
      'eddystone_namespace?': type('string').describe(
        'Eddystone-UID namespace (10 bytes) in hexstring format',
      ),
      'eddystone_url?': type('string').describe('Eddystone-URL url'),
      'for_site?': type('boolean'),
      'ibeacon_major?': type('number.integer').describe('bluetooth tag major'),
      'ibeacon_minor?': type('number.integer').describe('bluetooth tag minor'),
      'ibeacon_uuid?': type('string.uuid').describe('bluetooth tag UUID'),
      'id?': type('string.uuid'),
      'mac?': type('string').describe(
        'optiona, MAC of the beacon, currently used only to identify battery voltage',
      ),
      'map_id?': type('string.uuid').describe('map where the device belongs to'),
      'modified_time?': type('number'),
      'name?': type('string').describe('name / label of the device'),
      'org_id?': type('string.uuid'),
      'power?': type('number.integer >= -12 & number.integer <= 100').describe('in dBm'),
      'type?': type("'ibeacon' | 'eddystone-uid' | 'eddystone-url'"),
      'x?': type('number').describe('x in pixel'),
      'y?': type('number').describe('y in pixel'),
    }),
  )
  .output(BeaconSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdBeaconsBeaconId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/beacons/{beacon_id}',
    tags: ['Sites Beacons'],
    summary: 'getSiteBeacon',
    description: 'Get Site Beacon Details',
  })
  .input(type({ site_id: type('string.uuid'), beacon_id: type('string.uuid') }))
  .output(BeaconSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdBeaconsBeaconId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/beacons/{beacon_id}',
    tags: ['Sites Beacons'],
    summary: 'updateSiteBeacons',
    description: 'Update Site Beacon',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      beacon_id: type('string.uuid'),
      'created_time?': type('number'),
      'eddystone_instance?': type('string').describe(
        'Eddystone-UID instance (6 bytes) in hexstring format',
      ),
      'eddystone_namespace?': type('string').describe(
        'Eddystone-UID namespace (10 bytes) in hexstring format',
      ),
      'eddystone_url?': type('string').describe('Eddystone-URL url'),
      'for_site?': type('boolean'),
      'ibeacon_major?': type('number.integer').describe('bluetooth tag major'),
      'ibeacon_minor?': type('number.integer').describe('bluetooth tag minor'),
      'ibeacon_uuid?': type('string.uuid').describe('bluetooth tag UUID'),
      'id?': type('string.uuid'),
      'mac?': type('string').describe(
        'optiona, MAC of the beacon, currently used only to identify battery voltage',
      ),
      'map_id?': type('string.uuid').describe('map where the device belongs to'),
      'modified_time?': type('number'),
      'name?': type('string').describe('name / label of the device'),
      'org_id?': type('string.uuid'),
      'power?': type('number.integer >= -12 & number.integer <= 100').describe('in dBm'),
      'type?': type("'ibeacon' | 'eddystone-uid' | 'eddystone-url'"),
      'x?': type('number').describe('x in pixel'),
      'y?': type('number').describe('y in pixel'),
    }),
  )
  .output(BeaconSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdBeaconsBeaconId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/beacons/{beacon_id}',
    tags: ['Sites Beacons'],
    summary: 'deleteSiteBeacons',
    description: 'Delete Site Beacon',
  })
  .input(type({ site_id: type('string.uuid'), beacon_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdCallEventsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/call/events/count',
    tags: ['Sites Calls'],
    summary: 'countSiteCallEvents',
    description: 'Count Site Call Events',
  })
  .input(type({ site_id: type('string.uuid'), 'distinct?': type("'type' | 'app'") }))
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdCallEventsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/call/events/search',
    tags: ['Sites Calls'],
    summary: 'searchSiteCallEvents',
    description: 'Search Site Call Events',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'type?': type('string'),
      'ap?': type('string'),
      'mac?': type('string'),
      'app?': type('string'),
    }),
  )
  .output(
    type({
      'end?': 'number.integer',
      'limit?': 'number.integer',
      'results?': type(EventCallSchema).array(),
      'start?': 'number.integer',
      'total?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdClientsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/clients/count',
    tags: ['Sites Clients'],
    summary: 'countSiteByDistinctAttributesOfClients',
    description: 'Count by Distinct Attributes of Clients',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      distinct: type("'ssid' | 'ap' | 'ip' | 'vlan' | 'hostname' | 'os' | 'model' | 'device'"),
      'ssid?': type('string'),
      'ap?': type('string'),
      'ip address?': type('string.ip.v4'),
      'vlan?': type('string'),
      'hostname?': type('string'),
      'os?': type('string'),
      'model?': type('string'),
      'device?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdClientsDisconnect = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/clients/disconnect',
    tags: ['Sites Clients'],
    summary: 'disconnectSiteMultipleClients',
    description: 'To unauthorize multiple clients',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdClientsEventsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/clients/events/count',
    tags: ['Sites Clients'],
    summary: 'countSiteByDistinctAttributesOfClientsEvents',
    description: 'Count by Distinct Attributes of Client-Events',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type("'type' | 'proto' | 'band' | 'channel' | 'wlan_id' | 'ssid'"),
      'type?': type('string'),
      'reason_code?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ssid?': type('string'),
      'ap?': type('string'),
      'proto?': type("'b' | 'g' | 'n' | 'ac' | 'ax' | 'a'"),
      'band?': type("'24' | '5'"),
      'wlan_id?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdClientsEventsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/clients/events/search',
    tags: ['Sites Clients'],
    summary: 'searchSiteClientsEvents',
    description: 'Get Site Clients Events',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'type?': type('string'),
      'reason_code?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ssid?': type('string'),
      'ap?': type('string'),
      'proto?': type("'b' | 'g' | 'n' | 'ac' | 'ax' | 'a'"),
      'band?': type("'24' | '5'"),
      'wlan_id?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(EventsClientSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdClientsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/clients/search',
    tags: ['Sites Clients'],
    summary: 'searchSiteClientsWireless',
    description:
      'Search Wireless Clients\n\n**NOTE**: fuzzy logic can be used with ‘*’, supported filters: mac, hostname, device, os, model. E.g. /clients/search?device=Mac*&hostname=jerry',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'mac?': type('string'),
      'ip address?': type('string.ip.v4'),
      'hostname?': type('string'),
      'device?': type('string'),
      'os?': type('string'),
      'model?': type('string'),
      'ap?': type('string'),
      'ssid?': type('string'),
      'text?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(EventsClientSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdClientsSessionsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/clients/sessions/count',
    tags: ['Sites Clients'],
    summary: 'countSiteByDistinctAttributesOfClientSessions',
    description: 'Count by Distinct Attributes of Client Sessions',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type(
        "'ssid' | 'wlan_id' | 'ap' | 'mac' | 'client_family' | 'client_manufacture' | 'client_model' | 'client_os'",
      ),
      'ap?': type('string'),
      'band?': type('string'),
      'client_family?': type('string'),
      'client_manufacture?': type('string'),
      'client_model?': type('string'),
      'client_os?': type('string'),
      'ssid?': type('string'),
      'wlan_id?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdClientsSessionsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/clients/sessions/search',
    tags: ['Sites Clients'],
    summary: 'searchSiteClientWirelessSessions',
    description: 'Search Client Sessions',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'ap?': type('string'),
      'band?': type("'24' | '5'"),
      'client_family?': type('string'),
      'client_manufacture?': type('string'),
      'client_model?': type('string'),
      'client_username?': type('string'),
      'client_os?': type('string'),
      'ssid?': type('string'),
      'wlan_id?': type('string'),
      'psk_id?': type('string.uuid'),
      'psk_name?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(
        type(
          type({
            ap: 'string',
            band: 'string',
            client_manufacture: 'string',
            connect: 'number',
            disconnect: 'number',
            duration: 'number',
            mac: 'string',
            org_id: 'string.uuid',
            site_id: 'string.uuid',
            ssid: 'string',
            'tags?': 'string[]',
            timestamp: 'number',
            wlan_id: 'string.uuid',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdClientsUnauthorize = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/clients/unauthorize',
    tags: ['Sites Clients'],
    summary: 'unauthorizeSiteMultipleClients',
    description:
      'This unauthorize clients (if they are guest) and disconnect them. From the guest’s perspective, they will see the splash page again and go through the flow (e.g. Terms of Use) again.',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdClientsClientMacDisconnect = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/clients/{client_mac}/disconnect',
    tags: ['Sites Clients'],
    summary: 'disconnectSiteClient',
    description: 'This disconnect a client (and it’s likely to connect back)',
  })
  .input(
    type({ site_id: type('string.uuid'), client_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdClientsClientMacEvents = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/clients/{client_mac}/events',
    tags: ['Sites Clients'],
    summary: 'getSiteEventsForClient',
    description: 'Get the list of events for a specific client',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      client_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      'type?': type("'b' | 'g' | 'n'"),
      'proto?': type("'a' | 'b' | 'g' | 'n' | 'ac' | 'ax'"),
      'band?': type('string'),
      'channel?': type('string'),
      'wlan_id?': type('string'),
      'ssid?': type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(EventsClientSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdClientsClientMacUnauthorize = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/clients/{client_mac}/unauthorize',
    tags: ['Sites Clients'],
    summary: 'unauthorizeSiteClient',
    description:
      'This unauthorize a client (if it’s a guest) and disconnect it. From the guest’s perspective, s/he will see the splash page again and go through the flow (e.g. Terms of Use) again.',
  })
  .input(
    type({ site_id: type('string.uuid'), client_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevices = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices',
    tags: ['Sites Devices'],
    summary: 'getSiteDevices',
    description: 'Get list of devices on the site.',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'type?': type("'ap' | 'switch' | 'gateway' | 'all'"),
      'name?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema)).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevices = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices',
    tags: ['Sites Devices'],
    summary: 'createSiteDevice',
    description: 'Create a device',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesApChannels = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/ap_channels',
    tags: ['Sites Devices APs'],
    summary: 'getSiteDeviceRadioChannels',
    description: 'Get a list of allowed channels (per channel width)',
  })
  .input(type({ site_id: type('string.uuid'), 'country_code?': type('string') }))
  .output(
    type({
      band24_40mhz_allowed: 'boolean',
      band24_channels: type({}),
      band24_enabled: 'boolean',
      band5_channels: type({}),
      band5_enabled: 'boolean',
      certified: 'boolean',
      code: 'number.integer',
      dfs_ok: 'boolean',
      key: 'string',
      name: 'string',
      uses: 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesConfigHistoryCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/config_history/count',
    tags: ['Sites Devices'],
    summary: 'countSiteDeviceConfigHistory',
    description:
      'Counts the number of entries in device config history for distinct field with given filters',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type('string'),
      'mac?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesConfigHistorySearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/config_history/search',
    tags: ['Sites Devices'],
    summary: 'searchSiteDeviceConfigHistory',
    description: 'Search for entries in device config history',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'device_type?': type("'ap' | 'switch' | 'gateway'"),
      'mac?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(
        type(
          type({
            channel_24: 'number.integer',
            channel_5: 'number.integer',
            'radio_macs?': 'string[]',
            'radios?': type(type(type({ band: 'string', channel: 'number.integer' })).array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            secpolicy_violated: 'boolean',
            'ssids?': 'string[]',
            'ssids_24?': 'string[]',
            'ssids_5?': 'string[]',
            timestamp: 'number',
            version: 'string',
            'wlans?': type(
              type(
                type({
                  auth: 'string',
                  'bands?': 'string[]',
                  id: 'string.uuid',
                  ssid: 'string',
                  'vlan_ids?': 'string[]',
                }),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/count',
    tags: ['Sites Devices'],
    summary: 'countSiteDevices',
    description:
      'Counts the number of entries in ap events history for distinct field with given filters',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type(
        "'model' | 'version' | 'map_id' | 'hostname' | 'mxtunnel_status' | 'mxedge_id' | 'lldp_system_name' | 'lldp_system_desc' | 'lldp_port_id' | 'lldp_mgmt_addr'",
      ),
      'hostname?': type('string'),
      'model?': type('string'),
      'mac?': type('string'),
      'version?': type('string'),
      'mxtunnel_status?': type('string'),
      'mxedge_id?': type('string'),
      'lldp_system_name?': type('string'),
      'lldp_system_desc?': type('string'),
      'lldp_port_id?': type('string'),
      'lldp_mgmt_addr?': type('string'),
      'map_id?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number',
      limit: 'number.integer',
      percentage: 'number.integer',
      results: type(type(type({ count: 'number.integer', model: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesEventsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/events/count',
    tags: ['Sites Devices'],
    summary: 'countSiteDeviceEvents',
    description:
      'Counts the number of entries in ap events history for distinct field with given filters',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type("'model' | 'type' | 'type_code' | 'mac'"),
      'model?': type('string'),
      'type?': type('string'),
      'type_code?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      percentage: 'number.integer',
      results: type(type(type({ count: 'number.integer', type: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesEventsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/events/search',
    tags: ['Sites Devices'],
    summary: 'searchSiteDevicesEvents',
    description: 'Search Devices Events',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'device_type?': type("'ap' | 'switch' | 'gateway'"),
      'mac?': type('string'),
      'model?': type('string'),
      'text?': type('string'),
      'timestamp?': type('string'),
      'type?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      next: 'string',
      results: type(type(EventsDeviceApSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesExport = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/export',
    tags: ['Sites Devices'],
    summary: 'exportSiteDevices',
    description: 'To download the exported device information',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type('File').describe('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesImport = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/import',
    tags: ['Sites Devices'],
    summary: 'importSiteDevices',
    description:
      'Import Information for Multiple Devices\n\nCSV format:\n```csv\nmac,name,map_id,x,y,height,orientation,labels,band_24.power,band_24.bandwidth,band_24.channel,band_24.disabled,band_5.power,band_5.bandwidth,band_5.channel,band_5.disabled,band_6.power,band_6.bandwidth,band_6.channel,band_6.disabled\n5c5b53010101,"AP 1",845a23bf-bed9-e43c-4c86-6fa474be7ae5,30,10,2.3,45,"guest, campus, vip",1,20,0,false,0,40,0,false,17,80,0,false\n```',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema)).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesLastConfigCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/last_config/count',
    tags: ['Sites Devices'],
    summary: 'countSiteDeviceLastConfig',
    description:
      'Counts the number of entries in device config history for distinct field with given filters',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type("'version' | 'name' | 'site_id' | 'mac'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      percentage: 'number.integer',
      results: type(type(type({ ap: 'string', count: 'number.integer' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesLastConfigSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/last_config/search',
    tags: ['Sites Devices'],
    summary: 'searchSiteDeviceLastConfigs',
    description: 'Search Device Last Configs',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'device_type?': type("'ap' | 'switch' | 'gateway'"),
      'mac?': type('string'),
      'version?': type('string'),
      'name?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(
        type(
          type({
            channel_24: 'number.integer',
            channel_5: 'number.integer',
            'radio_macs?': 'string[]',
            'radios?': type(type(type({ band: 'string', channel: 'number.integer' })).array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            secpolicy_violated: 'boolean',
            'ssids?': 'string[]',
            'ssids_24?': 'string[]',
            'ssids_5?': 'string[]',
            timestamp: 'number',
            version: 'string',
            'wlans?': type(
              type(
                type({
                  auth: 'string',
                  'bands?': 'string[]',
                  id: 'string.uuid',
                  ssid: 'string',
                  'vlan_ids?': 'string[]',
                }),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesReprovision = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/reprovision',
    tags: ['Sites Devices APs'],
    summary: 'reprovisionSiteAllAps',
    description: 'To force all APs to reprovision itself again. ',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesResetRadioConfig = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/reset_radio_config',
    tags: ['Sites Devices APs'],
    summary: 'resetSiteAllApsToUseRrm',
    description: 'Reset all APs in the Site to use RRM',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      bands: type('string[]').describe('list of bands'),
      'force?': type('boolean').describe(
        'whether to reset those with radio disabled. default is false (i.e. if user intentionally disables a radio, honor it)',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesRestart = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/restart',
    tags: ['Sites Devices'],
    summary: 'multiRestartSiteDevices',
    description: 'Note that only the devices that are connected will be restarted.',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_ids: type('string.uuid[]'),
      'node?': type('string').describe(
        'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/search',
    tags: ['Sites Devices'],
    summary: 'searchSiteDevices',
    description: 'Search Device',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'hostname?': type('string'),
      'type?': type("'ap' | 'switch' | 'gateway'"),
      'model?': type('string'),
      'mac?': type('string'),
      'version?': type('string'),
      'power_constrained?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ip address?': type('string.ip.v4'),
      'mxtunnel_status?': type("'up' | 'down'"),
      'mxedge_id?': type('string.uuid'),
      'lldp_system_name?': type('string'),
      'lldp_system_desc?': type('string'),
      'lldp_port_id?': type('string'),
      'lldp_mgmt_addr?': type('string'),
      'band_24_channel?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'band_5_channel?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'band_6_channel?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'eth0_port_speed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type("'timestamp' | 'mac' | 'model' | 'sku'"),
      'desc-sort?': type("'timestamp' | 'mac' | 'model' | 'sku'"),
      'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(type(DeviceSearchApSchema).or(DeviceSearchSwitchGatewaySchema)).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesUpgrade = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/upgrade',
    tags: ['Sites Devices'],
    summary: 'getSiteDevicesUpgrade',
    description: 'Get all upgrades for site',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'status?': type(
        "'downloading' | 'completed' | 'created' | 'downloaded' | 'upgrading' | 'cancelled' | 'failed'",
      ),
    }),
  )
  .output(type(DeviceUpgradeResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesUpgrade = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/upgrade',
    tags: ['Sites Devices'],
    summary: 'multiUpgradeSiteDevices',
    description:
      'Upgrade Multiple Device\n\n**Note**: this call doesn’t guarantee the devices to be upgraded right away (they may be offline)',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'canary_phases?': type('number.integer[]').describe(
        'phases for canary deployment. Each phase represents percentage of AP’s that need to be upgraded. default is [1, 10, 50, 100]',
      ),
      'device_ids?': type('string[]'),
      'enable_p2p?': type('boolean').describe('whether to allow local AP-to-AP FW upgrade'),
      'force?': type('boolean').describe(
        'true will force upgrade when requested version is same as running version',
      ),
      'max_failure_percentage?': type('number >= 0 & number <= 100').describe(
        'percentage of failures allowed across the entire upgrade(not applicable for `big_bang`)',
      ),
      'max_failures?': type('number.integer[]').describe(
        'number of failures allowed within each phase(applicable for `canary` or `rrm`). Will be used if provided, else max_failure_percentage will be used',
      ),
      'models?': type('string[]'),
      'p2p_cluster_size?': type('number.integer >= 0'),
      'p2p_parallelism?': type('number.integer').describe(
        'number of parallel p2p download batches to creat',
      ),
      'reboot?': type('boolean').describe(
        'Reboot device immediately after upgrade is completed (Available on Junos OS devices)',
      ),
      'reboot_at?': type('number').describe(
        'reboot start time in epoch seconds, default is `start_time`',
      ),
      'rrm_first_batch_percentage?': type('number.integer').describe(
        'percentage of AP’s that need to be present in the first rrm batch',
      ),
      'rrm_max_batch_percentage?': type('number.integer').describe(
        'max percentage of AP’s that need to be present in each rrm batch',
      ),
      'rrm_mesh_upgrade?': type('string').describe(
        'sequential or parallel (default parallel). Whether to upgrade mesh AP’s parallelly or sequentially at the end of the upgrade',
      ),
      'rrm_node_order?': type("'fringe_to_center' | 'center_to_fringe'").describe(
        'Used in rrm to determine whether to start upgrade from fringe or center AP’s',
      ),
      'rrm_slow_ramp?': type('boolean').describe('true will make rrm batch sizes slowly ramp up'),
      'snapshot?': type('boolean').describe(
        'Perform recovery snapshot after device is rebooted (Available on Junos OS devices)',
      ),
      'start_time?': type('number').describe('upgrade start time in epoch seconds, default is now'),
      'strategy?': type("'big_bang' | 'canary' | 'serial' | 'rrm'").describe(
        '`big_bang` (upgrade all at once), `serial` (one at a time), `canary` or `rrm`',
      ),
      'version?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(DeviceUpgradeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesUpgradeUpgradeId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/upgrade/{upgrade_id}',
    tags: ['Sites Devices'],
    summary: 'getSiteUpgrade',
    description: 'Get Site Device Upgrade',
  })
  .input(type({ site_id: type('string.uuid'), upgrade_id: type('string.uuid') }))
  .output(DeviceUpgradeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesUpgradeUpgradeIdCancel = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/upgrade/{upgrade_id}/cancel',
    tags: ['Sites Devices'],
    summary: 'cancelSiteDeviceUpgrade',
    description:
      'Best effort to cancel an upgrade. Devices which are already upgraded wont be touched',
  })
  .input(type({ site_id: type('string.uuid'), upgrade_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesVersions = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/versions',
    tags: ['Sites Devices'],
    summary: 'getSiteAvailableDeviceVersions',
    description: 'Get Available Device Versions',
  })
  .input(type({ site_id: type('string.uuid'), 'type?': type("'ap' | 'switch' | 'gateway'") }))
  .output(
    type(
      type(
        type({
          model: type('string').describe('AP model (as seen in the device stats)'),
          'tag?': type('string').describe(
            'annotation, stable / beta / alpha. Or it can be empty or nothing which is likely a dev build',
          ),
          version: type('string').describe('firmware version'),
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesZerioze = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/zerioze',
    tags: ['Sites Devices APs'],
    summary: 'zeroizeSiteFipsAllAps',
    description: 'Zeroize all FIPS APs in the Site',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      password: type('string').describe('FIPS zeroize password'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesDeviceId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/{device_id}',
    tags: ['Sites Devices'],
    summary: 'getSiteDevice',
    description: 'Get Device Configuration',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdDevicesDeviceId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/devices/{device_id}',
    tags: ['Sites Devices'],
    summary: 'updateSiteDevice',
    description: 'Update Device Configuration',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type(type(DeviceApSchema).or(DeviceSwitchSchema)).or(DeviceGatewaySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdDevicesDeviceId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/devices/{device_id}',
    tags: ['Sites Devices'],
    summary: 'deleteSiteDevice',
    description: 'Delete Site Device',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdArp = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/arp',
    tags: ['Sites Devices Utilities'],
    summary: 'arpFromDevice',
    description:
      'ARP can be performed on the Device. The output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{ \n "event": "data", \n "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd", \n "data": { \n   "session": "session_id", \n   "raw": \n   "Output": "\\tMAC\\t\\tDEV\\tVLAN\\tRx Packets\\t\\t Rx Bytes\\t\\tTx Packets\\t\\t Tx Bytes\\tFlows\\tIdle sec\\n-----------------------------------------------------------------------------------------------------------------------"\n  } \n}\n```',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type({ session: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdBouncePort = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/bounce_port',
    tags: ['Sites Devices Switches'],
    summary: 'portsBounceFromSwitch',
    description:
      'Port Bounce can be performed from the Switch.The output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{\n    "event": "data",\n    "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd",\n    "data": {\n        "session": "session_id",\n        "raw": "Port bounce complete."\n    }\n}\n```',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'port?': type('string').describe('the port to bounce'),
      'ports?': type('string[]').describe('list of ports to bounce'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdCableTest = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/cable_test',
    tags: ['Sites Devices Switches'],
    summary: 'cableTestFromSwitch',
    description:
      'TDR can be performed from the Switch. The output will be available through websocket. As there can be multiple command issued against the same Switch at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{\n    "event": "data",\n    "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd",\n    "data": {\n        "session": "session_id",\n        "raw": "Interface TDR detail:\\nTest status : Test successfully executed  ge-0/0/0\\n"\n    }\n}\n```',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      port: type('string').describe('the port to run the cable test'),
    }),
  )
  .output(type({ session: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdCheckRadiusServer = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/check_radius_server',
    tags: ['Sites Synthetic Tests'],
    summary: 'triggerSiteSwitchRadiusSyntheticTest',
    description:
      'Ping test from the AP to confirm ‘reachability’ of the Radius server. Utilize Juniper EX switch(to which an AP is connected to) radius test capabilities to get details on the Radius Server ‘availability’.',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      password: type('string').describe('Specify the password associated with the username'),
      'profile?': type('string').describe(
        'Specify the access profile associated with the subscriber',
      ),
      user: type('string').describe('Specify the subscriber username to test'),
    }),
  )
  .output(type({ session: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdClearArp = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/clear_arp',
    tags: ['Sites Devices WAN Edges'],
    summary: 'clearSiteSsrArpCache',
    description:
      'Clear the entire ARP cache or a subset if arguments are provided.\n\n*Note*: port_id is optional if neither vlan nor ip is specified',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type({ session: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdClearBgp = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/clear_bgp',
    tags: ['Sites Devices WAN Edges'],
    summary: 'clearSiteSsrBgpRoutes',
    description: 'Clear routes associated with one or all BGP neighbors',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      neighbor: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('neighbor ip-address or `all`'),
      'type?': type("'in' | 'out' | 'hard' | 'soft'"),
      'vrf?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('vrf name'),
    }),
  )
  .output(type({ session: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdClearBpduError = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/clear_bpdu_error',
    tags: ['Sites Devices Switches'],
    summary: 'clearBpduErrosFromPortsOnSwitch',
    description:
      'Clear bridge protocol data unit (BPDU) error condition caused by the detection of a possible bridging loop from Spanning Tree Protocol (STP) operation that renders the port unoperational.',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'port?': type('string').describe(
        'the port on which to clear the detected BPDU error, or `all` for all ports',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdClearMacs = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/clear_macs',
    tags: ['Sites Devices Switches'],
    summary: 'clearAllLearnedMacsFromPortOnSwitch',
    description: 'Clear all learned MAC addresses, including persistent MAC addresses, on a port.',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'ports?': type('string[]').describe(
        'the ports on which to clear the detected BPDU error, or `["all"]` for all ports',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesDeviceIdConfigCmd = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/config_cmd',
    tags: ['Sites Devices'],
    summary: 'getSiteDeviceConfigCmd',
    description:
      'Get Config CLI Commands\nFor a brown-field switch deployment where we adopted the switch through Adoption Command, we do not wipe out / overwrite the existing config automatically. Instead, we generate CLI commands that we would have generated. The user can inspect, modify, and incorporate this into their existing config manually.\n\nOnce they feel comfortable about the config we generate, they can enable allow_mist_config where we will take full control of their config like a claimed switch',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'sort?': type("'true' | 'false'"),
    }),
  )
  .output(type({ cli: 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdHa = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/ha',
    tags: ['Sites Devices WAN Edges HA'],
    summary: 'createSiteDeviceHaCluster',
    description:
      'Create HA Cluster\nBoth nodes has to be in the same site. We expect the user to configure ha_sync / ha_data port in port_configs already\n\n### SRX cabling\n\nsee [Chassis Cluster User Guide for SRX Series Devices](https://www.juniper.net/documentation/us/en/software/junos/chassis-cluster-security-devices/topics/concept/chassis-cluster-srx-series-node-interface-understanding.html) Here’s the recommended cabling.\n\n#### SRX300\n\nFrom ZTP / default state, ge-0/0/0 and ge-0/0/7 (SFP) are default WAN ports and will get DHCP IP. However, ge-0/0/0 becomes OOB/fxp0 after cluster is enabled (i.e. using it for reach Mist is not recommended)\n\n1.  form cluster in UI\n2.  configure ge-0/0/7,ge-1/0/7 for WAN (reth0)\n3.  configure ge-0/0/2,ge-1/0/2 for ha_data\n4.  configure ge-0/0/3- for LAN or additional WAN e.g.\n    \n\n``` json\n{\n    "port_config": {\n        "ge-0/0/2,ge-1/0/2": {\n            "usage": "ha_data"\n        },\n        "ge-0/0/7,ge-1/0/7": {\n            "usage": "wan",\n            "redundant": true,\n            "reth_idx": 0,\n            "ip_config": {"type": "dhcp"}\n        },\n    }\n}\n\n```\n\n1.  connect ge-0/0/1 back to back for ha_control\n2.  connect ge-0/0/2 back to back for ha_data\n3.  connect both ge-0/0/7 to uplink switch to WAN and to reach Mist\n4.  power up both devices\n5.  it takes about 30 minutes for the cluster to form\n    \n\n#### SRX320\n\nFrom ZTP / default state, ge-0/0/0, ge-0/0/7 (SFP) and cl-1/0/0 (LTE) are default WAN ports and will get DHCP IP. However, ge-0/0/0 becomes OOB/fxp0 after cluster is enabled (i.e. using it for reach Mist is not recommended)\n\n##### ZTP via ge-0/0/7\n\nSimilar to SRX300\n\n##### ZTP via cl-1/0/0 (LTE)\n\n1.  form cluster in UI\n2.  configure cl-1/0/0, cl-3/0/0 as WAN (reth0)\n3.  configure ge-0/0/2,ge-3/0/2 for ha_data\n4.  same as above\n    \n\n#### SRX340 / SRX345 / SRX380\n\nSRX340/SRX345 has dedicated OOB/fxp0 ports\n\n1.  form cluster in UI\n2.  configure ge-0/0/0,ge-5/0/0 for WAN (reth0)\n3.  configure ge-0/0/2,ge-5/0/2 for ha_data\n4.  configure ge-0/0/3- for LAN or additional WAN\n5.  connect ge-0/0/0 to uplink switch to WAN and to reach Mist\n6.  connect ge-0/0/1 back-to-back for ha_control\n7.  connect ge-0/0/2 back-to-back for ha_data (fabric); or for SRX380, xe-0/0/16 if 10G SFP+ is used\n8.  connect ge-0/0/3- to LAN or additional WANs\n    \n\n#### SRX550\n\nge-0/0/0 becomes OOB/fxp0 after cluster is enabled, make suenable oob_ip_config as dhcp to maintain cloud connectivity\n\n1.  connect ge-0/0/0 to reach Mist (after cluster is fully up, this port becomes OOB/fxp0)\n2.  connect ge-0/0/1 back-to-back for ha_control\n3.  connect ge-0/0/2 back-to-back for ha_data (fabric)\n4.  connect ge-0/0/3 to WAN (after cluster is up, intended to be used for reth0)\n5.  connect ge-0/0/4- to LAN or additional WANs\n    \n\n#### SRX1500\n\nSRX1500 has, additionally, dedicated HA Control port\n\n1.  form cluster in UI\n2.  configure ge-0/0/0,ge-5/0/0 for WAN (reth0)\n3.  configure ge-0/0/1,ge-5/0/1 for ha_data\n4.  configure ge-0/0/2- for LAN or additional WAN\n5.  connect dedicated ha_control back-to-back\n6.  connect ge-0/0/0 to uplink switch to WAN and to reach Mist\n7.  connect ge-0/0/1 back-to-back for ha_data\n8.  connect ge-0/0/2- to LAN or additional WANs\n    \n\n#### SRX4100\n\nSRX4100 has dedicated ha_control and ha_data (fabric) ports\n\n1.  connect dedicated ha_control back-to-back\n2.  connect dedicated ha_data back-to-back\n3.  connect xe-0/0/0 to WAN to reach Mist\n4.  connect xe-0/0/1- to LAN or additional WANs\n    \n\n#### VSRX\n\nWhen standalone, VSRX has fxp0 as first Network Adapter, then ge-0/0/0-N When clustered, VSRX has fxp0, em0, then ge-0/0/0-N\n\n1.  connect net0 (fxp0) to WAN to reach Mist\n2.  connect net1 back-to-back for ha_control\n3.  connect net2 (ge-0/0/0) back-to-back for ha_data (fab0/fab1)\n4.  connect net3 (ge-0/0/1) to WAN, intended to be used for reth0\n5.  connect net4 (ge-0/0/2) to LAN\n    \n\nSRX340/SRX345 has dedicated OOB/fxp0 ports VSRX has fxp0 as first Network Adapter, then ge-0/0/0-N\n\n1.  connect ge-0/0/0 to WAN to reach Mist\n2.  connect ge-0/0/1 back-to-back for ha_control\n3.  connect ge-0/0/2 back-to-back for ha_data (fabric); or for SRX380, xe-0/0/16 if 10G SFP+ is used\n4.  connect ge-0/0/3- to LAN or additional WANs\n    \n\n#### SRX550\n\nge-0/0/0 becomes OOB/fxp0 after cluster is enabled, make suenable oob_ip_config as dhcp to maintain cloud connectivity\n\n1.  connect ge-0/0/0 to reach Mist (after cluster is fully up, this port becomes OOB/fxp0)\n2.  connect ge-0/0/1 back-to-back for ha_control\n3.  connect ge-0/0/2 back-to-back for ha_data (fabric)\n4.  connect ge-0/0/3 to WAN (after cluster is up, intended to be used for reth0)\n5.  connect ge-0/0/4- to LAN or additional WANs\n    \n\n#### SRX1500\n\nSRX1500 has, additionally, dedicated HA Control port\n\n1.  connect dedicated ha_control back-to-back\n2.  connect ge-0/0/0 to WAN to reach mist\n3.  connect ge-0/0/1 back-to-back for ha_data\n4.  connect ge-0/0/2- to LAN or additional WANs\n    \n\n#### SRX4100\n\nSRX4100 has dedicated ha_control and ha_data (fabric) ports\n\n1.  connect dedicated ha_control back-to-back\n2.  connect dedicated ha_data back-to-back\n3.  connect xe-0/0/0 to WAN to reach Mist\n4.  connect xe-0/0/1- to LAN or additional WANs',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      nodes: type(
        type(
          type({
            mac: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdDevicesDeviceIdHa = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/ha',
    tags: ['Sites Devices WAN Edges HA'],
    summary: 'swapSiteDeviceHaClusterNode',
    description: 'Swap nodes on the HA Cluster',
    deprecated: true,
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'mac?': type('string').describe(
        "when `op` ==`replacement_nodeX`, new node1\n's MAC, the device has to be standalone and assigned to the same site",
      ),
      op: type("'swap' | 'replace_node1'"),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdDevicesDeviceIdHa = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/ha',
    tags: ['Sites Devices WAN Edges HA'],
    summary: 'deleteSiteDeviceHaCluster',
    description: 'Delete HA Cluster',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdImageImageNumber = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/image{image_number}',
    tags: ['Sites Devices'],
    summary: 'addSiteDeviceImage',
    description: 'Attach up to 3 images to a device',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      image_number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdDevicesDeviceIdImageImageNumber = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/image{image_number}',
    tags: ['Sites Devices'],
    summary: 'deleteSiteDeviceImage',
    description: 'Delete image from a device',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      image_number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesDeviceIdIot = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/iot',
    tags: ['Sites Devices APs'],
    summary: 'getSiteDeviceIotPort',
    description: 'Returns the current state of each enabled IoT pin configured as an output.',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(
    type({ '[string]': 'number.integer' }).describe(
      'The property key is the IoT port name (e.g. "A1")',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdDevicesDeviceIdIot = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/iot',
    tags: ['Sites Devices APs'],
    summary: 'setSiteDeviceIotPort',
    description:
      '**Note**: For each IoT pin referenced:\n * The pin must be enabled using the Device `iot_config` API\n * The pin must support the output direction',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(
    type({ '[string]': 'number.integer' }).describe(
      'The property key is the IoT port name (e.g. "A1")',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdDevicesDeviceIdLocalPortConfig = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/local_port_config',
    tags: ['Sites Devices Switches'],
    summary: 'updateSiteLocalSwitchPortConfig',
    description: 'Sometimes HelpDesk Admin needs to change port configs',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'ae_disable_lacp?': type('boolean').describe('To disable LACP support for the AE interface'),
      'ae_idx?': type('number.integer').describe('Users could force to use the designated AE name'),
      'aggregated?': type('boolean'),
      'critical?': type('boolean').describe('if want to generate port up/down alarm'),
      'description?': type('string'),
      'disable_autoneg?': type('boolean').describe(
        'if `speed` and `duplex` are specified, whether to disable autonegotiation',
      ),
      'duplex?': type("'auto' | 'full' | 'half'"),
      'dynamic_usage?': type('string | null').describe(
        'Enable dynamic usage for this port. Set to `dynamic` to enable.',
      ),
      'esilag?': type('boolean'),
      'mtu?': type('number.integer').describe(
        'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation',
      ),
      'no_local_overwrite?': type('boolean').describe(
        'prevent helpdesk to override the port config',
      ),
      'poe_disabled?': type('boolean'),
      'speed?': type("'auto' | '10m' | '100m' | '1g' | '2.5g' | '5g'"),
      usage: type('string').describe(
        'port usage name. \n\nIf EVPN is used, use `evpn_uplink`or `evpn_downlink`',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdDevicesDeviceIdLocalPortConfig = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/local_port_config',
    tags: ['Sites Devices Switches'],
    summary: 'deleteSiteLocalSwitchPortConfig',
    description: 'Sometimes HelpDesk Admin needs to change port configs',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdLocate = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/locate',
    tags: ['Sites Devices APs'],
    summary: 'startSiteLocateDevice',
    description:
      'Locate a Device by blinking it’s LED, it’s a persisted state that has to be stopped by calling Stop Locating API',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdPing = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/ping',
    tags: ['Sites Devices Utilities'],
    summary: 'pingFromDevice',
    description:
      'Ping from AP, Switch and SSR\n\nPing can be performed from the Device. The output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{\n    "event": "data",\n    "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd",\n    "data": {\n        "session": "session_id",\n        "raw": "64 bytes from 23.211.0.110: seq=8 ttl=58 time=12.323 ms\\n"\n    }\n}\n```',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'count?': type('number.integer'),
      'egress_interface?': type('string').describe(
        'Interface through which packet needs to egress',
      ),
      host: type('string.ip.v4'),
      'size?': type('number.integer >= 56 & number.integer <= 65535'),
    }),
  )
  .output(type({ session: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdPollStats = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/poll_stats',
    tags: ['Sites Devices Switches'],
    summary: 'pollSiteSwitchStats',
    description:
      'This API can be used to poll statistics from the Switch proactively once. After it is called, the statistics will be pushed back to the cloud within the statistics interval.',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdReleaseDhcp = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/release_dhcp',
    tags: ['Sites Devices WAN Edges'],
    summary: 'releaseSiteSsrDhcpLease',
    description: 'Releases an active DHCP lease.',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      port: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The nework interface on which to release the current DHCP release'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdRequestZtpPassword = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/request_ztp_password',
    tags: ['Sites Devices'],
    summary: 'getSiteDeviceZtpPassword',
    description:
      'In the case where soemthing happens during/after ZTP, the root-password is modified (required for ZTP to set up outbound-ssh) but the user-defined password config has not be configured. This API can be used to retrieve the temporary password.',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(
    type({
      root_password: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdResolveDns = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/resolve_dns',
    tags: ['Sites Devices WAN Edges'],
    summary: 'testSiteSsrDnsResolution',
    description:
      'DNS resolutions are performed on the Device. The output will be available through websocket. As there can be multiple command issued against the same SSR at the same time and the output all goes through the same websocket stream, `session` is used for demux.\n \n #### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```\n Router      | Hostname               | Resolved | Last Resolved        | Expiration\n-------------|------------------------|----------|----------------------|---------------------\n test-device | xxx.yyy.net            | Y        | 2022-03-28T03:56:49Z | 2022-03-28T03:57:49Z\n```',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type({ session: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdRestart = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/restart',
    tags: ['Sites Devices'],
    summary: 'restartSiteDevice',
    description: 'Restart / Reboot a device',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'member?': type('string').describe('optional for VC member'),
      'node?': type('string').describe(
        'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdServicePing = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/service_ping',
    tags: ['Sites Devices WAN Edges'],
    summary: 'servicePingFromSsr',
    description:
      'Ping from SSR\n\nService Ping can be performed from the Device. The output will be available through websocket. As there can be multiple command issued against the same device at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```json\n{\n    "event": "data",\n    "channel": "/sites/4ac1dcf4-9d8b-7211-65c4-057819f0862b/devices/00000000-0000-0000-1000-5c5b350e0060/cmd",\n    "data": {\n        "session": "session_id",\n        "raw": "64 bytes from 23.211.0.110: seq=8 ttl=58 time=12.323 ms\\n"\n    }\n}\n```',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'count?': type('number.integer'),
      host: type('string.ip.v4'),
      service: type('string').describe('ping packet takes the same path as the service'),
      'size?': type('number.integer >= 56 & number.integer <= 65535'),
      'tenant?': type('string').describe('tenant context in which the packet is sent'),
    }),
  )
  .output(type({ session: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdShowRoute = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/show_route',
    tags: ['Sites Devices WAN Edges'],
    summary: 'getSiteSsrAndSrxRoutes',
    description:
      'Get routes from the Device. The output will be available through websocket. As there can be multiple command issued against the same device at the same time and the output all goes through the same websocket stream, `session` is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```\nshow service-path\n\nService    Service-route     Type              Destination  Next-Hop  Interface  Vector  Cost  Rate  Capacity        State\n\nWeb        web-route1        service-agent     4.4.4.4      1.1.1.2     lan        red     10    1    200/3000       Up*\nWeb        web-route1        service-agent     4.4.4.4      1.1.1.3     lan        red     10    1    200/3000       Up\nWeb        web-route2        service-agent     5.5.5.5      2.2.2.2     lan       blue     20    2    50/unlimited   Down\nLogin      <None>            BgpOverSVR        10.1.1.1     1.2.3.4     wan        red     10    3        -          Up\nLogin      <None>            BgpOverSVR        11.1.1.1     1.2.3.4     wan        red     10    1        -          Up\nApp1       <None>            Routed                -           -         -          -      -     -        -          -\nApp1       learned-routed    Routed                -           -         -          -      -     -        -          -\n```',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'neighbor?': type('string'),
      'prefix?': type('string').describe('route prefix'),
      'protocol?': type('string').describe('only bgp is supported'),
      'route?': type("'received' | 'advertised'").describe(
        'if specified, dump both received and advertised\n* for SSR, show bgp neighbors 10.250.18.202 received-routes/advertised-routes\n* for SRX, show route receive-protocol/advertise-protocol bgp 192.168.255.12',
      ),
      'vrf_name?': type('string'),
    }),
  )
  .output(type({ session: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdShowSession = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/show_session',
    tags: ['Sites Devices WAN Edges'],
    summary: 'getSiteSsrAndSrxSessions',
    description:
      'Get active sessions passing through the Device. The output will be available through websocket. As there can be multiple command issued against the same device at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```\n##### Example output from ws stream\n```\nadmin@ssr.node# show sessions\nFri 2020-04-17 16:55:34 UTC\n\nNode: node1\n\n====================================== ===== ============= =========== ========== ====== ======= ================= ========== ================= =========== ================= ========== =================== ========= =================\n Session Id                             Dir   Service       Tenant      Dev Name   VLAN   Proto   Src IP            Src Port   Dest IP           Dest Port   NAT IP            NAT Port   Payload Encrypted   Timeout   Uptime\n====================================== ===== ============= =========== ========== ====== ======= ================= ========== ================= =========== ================= ========== =================== ========= =================\n 01187fb8-765a-45e5-ae90-37d77f15e292   fwd   Internet      lanSubnet   lan           0   udp     192.168.0.28         44674   35.166.173.18          9930   96.230.191.130       19569   false                   154   0 days  0:00:28\n 01187fb8-765a-45e5-ae90-37d77f15e292   rev   Internet      lanSubnet   wan           0   udp     35.166.173.18         9930   96.230.191.130        19569   0.0.0.0                  0   false                   154   0 days  0:00:28\n 0859a4ae-bcff-4aa6-b812-79a5236a6c13   fwd   Internet      lanSubnet   lan           0   tcp     192.168.0.41         60843   17.249.171.246          443   96.230.191.130       51941   false                     2   0 days  0:00:10\n\n```',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string'),
      'service_name?': type('string').describe(
        'The exact service name for which to display the active sessions',
      ),
    }),
  )
  .output(type({ session: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdSnapshot = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/snapshot',
    tags: ['Sites Devices Utilities'],
    summary: 'createSiteDeviceSnapshot',
    description:
      'Create recovery device snapshot (Available on Junos OS EX2300-, EX3400-, EX4400- devices)',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(
    type({
      'status_id?': type('string').describe('the internal status id'),
      'staus?': "'starting' | 'inprogress' | 'success' | 'error' | 'scheduled'",
      'timestamp?': 'number',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdSupport = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/support',
    tags: ['Sites Devices'],
    summary: 'uploadSiteDeviceSupportFile',
    description:
      'Support / Upload device support files\n\n#### Info Param\n**Parameter**|**Type**|**Description** \n :-------------: |:-------------: |:-------------: \nprocess|string|Upload 1 file with output of show system processes extensive\noutbound-ssh|string|Upload 1 file that concatenates all /var/log/outbound-ssh.log* files\nmessages|string|Upload 1 to 10 /var/log/messages* files\ncore-dumps|string|Upload all core dump files, if any\nfull|string|Upload 1 file with output of request support information, 1 file that concatenates all /var/log/outbound-ssh.log files, all core dump files, and the 3 most recent /var/log/messages files',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'info?': type("'process' | 'outbound-ssh' | 'full'").describe(
        'optional choice: process, outbound-ssh, and full (default)',
      ),
      'node?': type('string').describe(
        'optional: for SSR, if node is not present, both nodes support files are uploaded',
      ),
      'num_messages_files?': type('number.integer >= 1 & number.integer <= 10').describe(
        'optional: number of most recent messages files to upload.',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdSyntheticTest = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/synthetic_test',
    tags: ['Sites Synthetic Tests'],
    summary: 'triggerSiteDeviceSyntheticTest',
    description: 'Device Synthetic Test\n',
    successDescription: 'scheduled',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'hostname?': type('string').describe('if `type`==`dns`'),
      'ip?': type('string').describe('if `type`==`arp`'),
      'password?': type('string').describe('if `type`==`radius`'),
      'type?': type("'dns' | 'arp' | 'dhcp' | 'curl' | 'radius' | 'speedtest' | 'dhcp6'"),
      'url?': type('string').describe('if `type`==`curl`'),
      'username?': type('string').describe('if `type`==`radius`'),
      'vlan_id?': type('number.integer'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdTraceroute = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/traceroute',
    tags: ['Sites Devices Utilities'],
    summary: 'tracerouteFromDevice',
    description:
      'Traceroute can be performed from the Device. The output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    "subscribe": "/sites/{site_id}/devices/{device_id}/cmd"\n}\n```',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'host?': type('string').describe('host name'),
      'port?': type('number.integer').describe('when protocol=udp, the udp port to use'),
      'protocol?': type("'udp' | 'icmp'").describe('udp (default) /icmp'),
      'timeout?': type('number.integer').describe(
        'maximum time in seconds to wait for the response',
      ),
    }),
  )
  .output(type({ session: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdUnlocate = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/unlocate',
    tags: ['Sites Devices APs'],
    summary: 'stopSiteLocateDevice',
    description: 'Stop Locate a Device',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdUpgrade = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/upgrade',
    tags: ['Sites Devices'],
    summary: 'upgradeSiteDevice',
    description: 'Device Upgrade',
  })
  .input(
    type({ site_id: type('string.uuid'), device_id: type('string.uuid'), version: type('string') }),
  )
  .output(
    type({
      status: "'starting' | 'inprogress' | 'success' | 'error' | 'scheduled'",
      status_id: type('number.integer').describe('the internal status id'),
      timestamp: type('number').describe('timestamp'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdDevicesDeviceIdVc = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/vc',
    tags: ['Sites Devices Switches Virtual Chassis'],
    summary: 'getSiteVirtualChassis',
    description:
      'Get VC Status\n\nThe API returns a combined view of the VC status which includes topology and stats_',
    successDescription: 'Example response',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type({ 'id?': DeviceSwitchVcSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdVc = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/vc',
    tags: ['Sites Devices Switches Virtual Chassis'],
    summary: 'createSiteVirtualChassis',
    description:
      'For models (e.g. EX3400 and up) having dedicated VC ports, it is easier to form a VC by just connecting cables with the dedicated VC ports. Cloud will detect the new VC and update the inventory.\n\nIn case that the user would like to choose the dedicated switch as a VC master. Or for EX2300-C-12P and EX2300-C-12T which doesn’t have dedicated VC ports, below are procedures to automate the VC creation:\n\n1. Power on the switch that is choosen as the VC master first. And the powering on the other member switches.\n2. Claim or adopt all these switches under the same organization’s Inventory\n3. Assign these switches into the same Site\n4. Invoke vc command on the switch choosen to be the VC master. For EX2300-C-12P, VC ports will be created automatically.\n5. Connect the cables to the VC ports for these switches\n6. Wait for the VC to be formed. The Org’s inventory will be updated for the new VC.',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'member?': type('number.integer').describe('Only if `op`==`renumber`'),
      'members?': type(
        type({
          'mac?': type('string').describe('same as the mac of device_id. Required if `op`==`add`'),
          'member?': type('number.integer').describe(
            'Required if `op`==`remove`. Optional if `op`==`add`',
          ),
          'vc_ports?': type('string[]').describe('Optional. Only if `op`==`add`'),
          'vc_role?': type("'master' | 'backup' | 'linecard'").describe(
            'Optional. Only if `op`==`add`',
          ),
        }),
      ).array(),
      'new-member?': type('number.integer').describe('Only if `op`==`renumber`'),
      'op?': type("'add' | 'remove' | 'renumber'"),
    }),
  )
  .output(type({ 'id?': DeviceSwitchVcSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdDevicesDeviceIdVc = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/vc',
    tags: ['Sites Devices Switches Virtual Chassis'],
    summary: 'updateSiteVirtualChassisMember',
    description:
      'The VC creation and adding member switch API will update the device’s virtual chassis config which is applied after VC is formed to create JUNOS pre-provisioned virtual chassis configuration.\n\n## Change to use preprovisioned VC\nTo switch the VC to use preprovisioned VC, enable preprovisioned in virtual_chassis config. Both vc_role master and backup will be matched to routing-engine role in Junos preprovisioned VC config. Member-id will be determined by the sequence of listed members.\n\nNotice: to configure preprovisioned VC, every member of the VC must be presented in members or the confg push will be failed.\n\n## Add new members\nFor models (e.g. EX4300 and up) having dedicated VC ports, it is easier to add new member switches into a VC by just connecting cables with the dedicated VC ports. Cloud will detect the new members and update the inventory.\n\nFor EX2300 VC, adding new members requires to follow the procedures below:\n1. Powering on the new member switches and ensuring cables are not connected to any VC ports.\n2. Claim or adopt all new member switches under the VC’s organization Inventory\n3. Assign all new member switches to the same Site as the VC\n4. Invoke vc command to add switches to the VC.\n5. Connect the cables to the VC ports for these switches\n6. After a while, the Org’s Inventory shows this new switches has been added into the VC.\n\n## Removing member switch\nTo remove a member switch from the VC, following the procedures below:\n\n1. Ensuring the VC is connected to the cloud first\n2. Unplug the cable from the VC port of the switch\n3. Waiting for the VC state (vc_state) of this switch is changed to not-present\n4. Invoke update_vc with remove to remove this switch from the VC\n5. The Org’s Inventory shows the switch is removed.\n\nPlease notice that member ID 0 (fpc0) cannot be removed. When a VC has two switches left, unpluging the cable may result in the situation that fpc0 becomes a line card (LC). When this situation is happened, please re-plug in the cable, wait for both switches becoming present (show virtual-chassis) and then removing the cable again.\n\n## Renumber a member switch\nWhen a member switch doesn’t work properly and needed to be replaced, the renumber API could be used. The following two types of renumber are supported:\n\n1. Replace a non-fpc0 member switch\n2. Replace fpc0. When fpc0 is relaced, PAPI device config and JUNOS config will be both updated.\n\nFor renumber to work, the following procedures are needed: \n1. Ensuring the VC is connected to the cloud and the state of the member switch to be replaced must be non present. \n2. Adding the new member switch to the VC \n3. Waiting for the VC state (vc_state) of this VC to be updated to API server \n4. Invoke vc with renumber to replace the new member switch from fpc X to',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'member?': type('number.integer').describe('Only if `op`==`renumber`'),
      'members?': type(
        type({
          'mac?': type('string').describe('same as the mac of device_id. Required if `op`==`add`'),
          'member?': type('number.integer').describe(
            'Required if `op`==`remove`. Optional if `op`==`add`',
          ),
          'vc_ports?': type('string[]').describe('Optional. Only if `op`==`add`'),
          'vc_role?': type("'master' | 'backup' | 'linecard'").describe(
            'Optional. Only if `op`==`add`',
          ),
        }),
      ).array(),
      'new-member?': type('number.integer').describe('Only if `op`==`renumber`'),
      'op?': type("'add' | 'remove' | 'renumber'"),
    }),
  )
  .output(type({ 'id?': DeviceSwitchVcSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdDevicesDeviceIdVc = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/vc',
    tags: ['Sites Devices Switches Virtual Chassis'],
    summary: 'deleteSiteVirtualChassis',
    description:
      'When all the member switches of VC are removed and only member ID 0 is left, the cloud would detect this situation and automatically changes the single switch to non-VC role.\n\nFor some unexpected cases that the VC is gone and disconncted, the API below could be used to change the state of VC’s switches to be standalone. After it is executed, all the switches will be shown as standalone switches under Inventory.',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdDevicesDeviceIdVcVcPort = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/devices/{device_id}/vc/vc_port',
    tags: ['Sites Devices Switches Virtual Chassis'],
    summary: 'setSiteVcPort',
    description: 'Set VC port',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      members: type(type(type({ member: 'number', 'vc_ports?': 'string[]' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      op: type("'set' | 'delete'"),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdEventsFastRoam = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/events/fast_roam',
    tags: ['Sites Events'],
    summary: 'getSiteRoamingEvents',
    description: 'Roaming Events data',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'type?': type("'success' | 'fail' | 'none'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': type('string').describe(
        'the link to query next set of results. value is null if no next page exists.',
      ),
      results: type(
        type(
          type({
            ap_mac: 'string',
            client_mac: 'string',
            fromap: 'string',
            latency: 'number',
            ssid: 'string',
            'subtype?': 'string',
            timestamp: type('number').describe('timestamp of the event in nsec'),
            'type?': type("'success' | 'fail' | 'none' | 'poor' | 'pingpong' | 'slow'").describe(
              'success / fail / none / poor/ pingpong / slow',
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdEventsInterference = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/events/interference',
    tags: ['Sites Events'],
    summary: 'getSiteInterferenceEvents',
    description: 'Get Interference Events',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      page: 'number.integer',
      results: type(
        type(
          type({
            ap_id: 'string.uuid',
            band: 'number.integer',
            channel_util: 'number',
            'channels?': 'number.integer[]',
            rssi: 'number',
            source: 'string',
            timestamp: 'number',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdEventsSystemCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/events/system/count',
    tags: ['Sites Events'],
    summary: 'countSiteSystemEvents',
    description: 'Count System Events',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type("'type'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdEventsSystemSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/events/system/search',
    tags: ['Sites Events'],
    summary: 'searchSiteSystemEvents',
    description: 'Search System Events',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'type?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(EventsDeviceApSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdEvpnTopologies = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/evpn_topologies',
    tags: ['Sites Devices Switches EVPN'],
    summary: 'getSiteEvpnTopologies',
    description: 'Get the existing EVPN topology',
    successDescription: 'Example response',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(JunosEvpnTopologySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdEvpnTopologies = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/evpn_topologies',
    tags: ['Sites Devices Switches EVPN'],
    summary: 'createSiteEvpnTopology',
    description:
      'While all the `evpn_id` / `downlink_ips` can be specifidd by hand, the easiest way is to call the `build_vpn_topology` API, allowing you to examine the diff, and update it yourself. You can also simply call it with `overwrite=true` which will apply the updates for you.\n\n**Notes:**\n1. You can use `core` / `distribution` / `access` to create a CLOS topology\n2. You can also use `core` / `distribution` to form a 2-tier EVPN topology where ESI-Lag is configured distribution to connect to access switches\n3. In a small/medium campus, `collapsed-core` can be used where core switches are the inter-connected to do EVPN\n4. The API uses a few pre-defined parameters and best-practices to generate the configs. It can be customized by using `evpn_options` in Site Setting / Network Template. (e.g. a different subnet for the underlay)\n\n#### Collapsed Core\nIn a small-medium campus, EVPN can also be enabled only at the core switches (up to 4) by assigning all participating switches with `collapsed-core role`. When there are more than 2 switches, a ring-like topology will be formed.\n\n#### ESI-Lag\nIf the access switchess does not have EVPN support, you can take advantage of EVPN by setting up ESI-Lag on distribution switches\n\n#### Leaf / Access / Collapsed-Core\nFor leaf nodes in a EVPN topology, you’d have to configure the IPs for networks that would participate in EVPN. Optionally, VRFs to isolate traffic from one tenant verus another',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'id?': type('string'),
      'name?': type('string'),
      'pod_names?': type({ '[string]': 'string' }).describe('Property key is the pod number'),
      switches: type(
        type({
          'deviceprofile_id?': 'string',
          'downlink_ips?': 'string[]',
          'downlinks?': 'string[]',
          'esilaglinks?': 'string[]',
          'evpn_id?': 'number.integer',
          'mac?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'pod?': type('number.integer >= 1 & number.integer <= 255').describe(
            'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
          ),
          'role?': type(
            "'core' | 'distribution' | 'access' | 'collapsed-core' | 'none' | 'esilag-access'",
          ).describe('use `role`==`none` to remove a switch from the topology'),
          'site_id?': 'string',
          'uplinks?': 'string[]',
        }),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(JunosEvpnTopologySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdEvpnTopologiesEvpnTopologyId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/evpn_topologies/{evpn_topology_id}',
    tags: ['Sites Devices Switches EVPN'],
    summary: 'getSiteEvpnTolopogy',
    description: 'Get One EVPN Topology Detail',
  })
  .input(type({ site_id: type('string.uuid'), evpn_topology_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdEvpnTopologiesEvpnTopologyId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/evpn_topologies/{evpn_topology_id}',
    tags: ['Sites Devices Switches EVPN'],
    summary: 'updateSiteEvpnTopology',
    description: 'Update the EVPN Topolgy',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      evpn_topology_id: type('string.uuid'),
      'id?': type('string'),
      'name?': type('string'),
      'pod_names?': type({ '[string]': 'string' }).describe('Property key is the pod number'),
      switches: type(
        type({
          'deviceprofile_id?': 'string',
          'downlink_ips?': 'string[]',
          'downlinks?': 'string[]',
          'esilaglinks?': 'string[]',
          'evpn_id?': 'number.integer',
          'mac?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'pod?': type('number.integer >= 1 & number.integer <= 255').describe(
            'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
          ),
          'role?': type(
            "'core' | 'distribution' | 'access' | 'collapsed-core' | 'none' | 'esilag-access'",
          ).describe('use `role`==`none` to remove a switch from the topology'),
          'site_id?': 'string',
          'uplinks?': 'string[]',
        }),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(JunosEvpnTopologySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdEvpnTopologiesEvpnTopologyId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/evpn_topologies/{evpn_topology_id}',
    tags: ['Sites Devices Switches EVPN'],
    summary: 'deleteSiteEvpnTopology',
    description: 'Delete the site EVPN Topology',
  })
  .input(type({ site_id: type('string.uuid'), evpn_topology_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdGuests = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/guests',
    tags: ['Sites Guests'],
    summary: 'getSiteAllGuestAuthorizations',
    description: 'Get Guest Authorizations',
  })
  .input(type({ site_id: type('string.uuid'), 'wlan_id?': type('string') }))
  .output(type(GuestSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdGuestsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/guests/count',
    tags: ['Sites Guests'],
    summary: 'countSiteGuestAuthorizations',
    description: 'Count Authorized Guest',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type("'auth_method' | 'ssid' | 'company'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdGuestsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/guests/search',
    tags: ['Sites Guests'],
    summary: 'searchSiteGuestAuthorization',
    description: 'Search Authorized Guest',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'wlan_id?': type('string'),
      'auth_method?': type('string'),
      'ssid?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      next: 'string',
      results: type(
        type(
          type({
            ap: 'string',
            auth_method: 'string',
            authorized_expiring_time: 'number',
            authorized_time: 'number',
            company: 'string',
            email: 'string',
            name: 'string',
            ssid: 'string',
            timestamp: 'number',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdGuestsGuestMac = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/guests/{guest_mac}',
    tags: ['Sites Guests'],
    summary: 'getSiteGuestAuthorization',
    description: 'Get Guest Authorization',
  })
  .input(type({ site_id: type('string.uuid'), guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
  .output(GuestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdGuestsGuestMac = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/guests/{guest_mac}',
    tags: ['Sites Guests'],
    summary: 'updateSiteGuestAuthorization',
    description: 'Update Guest Authorization  ',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      'authorized?': type('boolean').describe('whether the guest is current authorized'),
      'authorized_expiring_time?': type('number.integer').describe(
        'when the authorization would expire',
      ),
      'authorized_time?': type('number.integer').describe('when the guest was authorized'),
      'company?': type('string').describe('optional, the info provided by user'),
      'email?': type('string.email').describe('optional, the info provided by user'),
      'field1?': type('string').describe('optional, the info provided by user'),
      'field2?': type('string'),
      'field3?': type('string'),
      'field4?': type('string'),
      'mac?': type('string').describe('mac'),
      'minutes?': type('number.integer').describe('minutes, the maximum is 259200 (180 days)'),
      'name?': type('string').describe('optional, the info provided by user'),
      'ssid?': type('string'),
      'wlan_id?': type('string.uuid'),
    }),
  )
  .output(GuestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdGuestsGuestMac = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/guests/{guest_mac}',
    tags: ['Sites Guests'],
    summary: 'deleteSiteGuestAuthorization',
    description: 'Delete Guest Authorization',
  })
  .input(type({ site_id: type('string.uuid'), guest_mac: type('string').and(/^[0-9a-fA-F]{12}$/) }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdInsightsClientClientMacMetric = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/insights/client/{client_mac}/{metric}',
    tags: ['Sites Insights'],
    summary: 'getSiteInsightMetricsForClient',
    description:
      'Get Client Insight Metrics\nSee metrics possibilities at /api/v1/const/insight_metrics',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      client_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      metric: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'interval?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      interval: 'number.integer',
      results: type(type(type({})).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('results depends on the `metric`'),
      start: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdInsightsDeviceDeviceMacMetric = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/insights/device/{device_mac}/{metric}',
    tags: ['Sites Insights'],
    summary: 'getSiteInsightMetricsForDevice',
    description:
      'Get AP Insight Metrics\nSee metrics possibilities at /api/v1/const/insight_metrics',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      metric: type('string'),
      device_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'interval?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      interval: 'number.integer',
      results: type('string | number.integer').array(),
      'rt?': 'string[]',
      start: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdInsightsRogues = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/insights/rogues',
    tags: ['Sites Insights'],
    summary: 'getSiteRogueAPs',
    description: 'Get Site Rogue/Neighbor APs',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'type?': type("'honeypot' | 'lan' | 'others' | 'spoof'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'interval?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': type('string').describe(
        'link to next set of results. If more results aren’t present, next is null.',
      ),
      results: type(
        type(
          type({
            ap_mac: type('string').describe(
              'mac of the device that had strongest signal strength for ssid/bssid pair',
            ),
            avg_rssi: type('number').describe(
              'average signal strength of ap_mac for ssid/bssid pair',
            ),
            bssid: type('string').describe('bssid of the network detected as threat'),
            channel: type('string').describe('channel over which ap_mac heard ssid/bssid pair'),
            'delta_x?': type('number').describe(
              'X position relative to the reporting AP (`ap_mac`)',
            ),
            'delta_y?': type('number').describe(
              'Y position relative to the reporting AP (`ap_mac`)',
            ),
            num_aps: type('number.integer').describe('num of aps that heard the ssid/bssid pair'),
            'seen_on_lan?': type('boolean').describe(
              'whether the reporting AP see a wireless client (on LAN) connecting to it',
            ),
            'ssid?': type('string').describe('ssid of the network detected as threat'),
            'times_heard?': type('number.integer').describe(
              'represents number of times the pair was heard in the interval. Each count roughly corresponds to a minute.',
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdInsightsRoguesClients = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/insights/rogues/clients',
    tags: ['Sites Insights'],
    summary: 'getSiteRogueClients',
    description: 'Get Rogue Clients',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'interval?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      next: 'string',
      results: type(
        type(
          type({
            annotation: 'string',
            ap_mac: 'string',
            avg_rssi: 'number',
            band: 'string',
            bssid: 'string',
            client_mac: 'string',
            num_aps: 'number.integer',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdInsightsMetric = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/insights/{metric}',
    tags: ['Sites Insights'],
    summary: 'getSiteInsightMetrics',
    description:
      'Get Site Insight Metrics\nSee metrics possibilities at /api/v1/const/insight_metrics',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      metric: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'interval?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      interval: 'number.integer',
      results: type(type(type({})).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('results depends on the `metric`'),
      start: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdLicensesUsages = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/licenses/usages',
    tags: ['Sites Licenses'],
    summary: 'getSiteLicenseUsage',
    description:
      'This shows license usage (i.e. needed) based on the features enabled for the site.',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(
    type({
      org_entitled: type({ '[string]': 'number.integer' }).describe(
        'license entitlement for the entire org',
      ),
      svna_enabled: type('boolean').describe(
        'license entitlement for the Switch device whether SVNA enabled',
      ),
      trial_enabled: 'boolean',
      usages: type({ '[string]': 'number.integer' }).describe('subscriptions and their quantities'),
      vna_enabled: type('boolean').describe(
        'license entitlement for the AP device whether VNA enabled',
      ),
      wvna_enabled: type('boolean').describe(
        'license entitlement for the Gateway device whether WVNA enabled',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdLocationCoverage = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/location/coverage',
    tags: ['Sites Location'],
    summary: 'getSiteBeamCoverageOverview',
    description: 'Get Beam Coverage Overview',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'map_id?': type('string'),
      'type?': type("'sdkclient' | 'client' | 'asset'"),
      'duration?': type("'1d' | '5h' | '1h' | '30m'"),
      'resolution?': type("'default' | 'fine'"),
      'client_type?': type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(
    type({
      beams_means: type('number[][]').describe(
        'list of [x, y, mean]s, x/y are in meters (UI would need to use map.ppm to calulate the pixel location from top-left).',
      ),
      end: 'number.integer',
      gridsize: type('number').describe('the size of grid, in meter'),
      result_def: type('string[]').describe('list of names annotating the fields in results'),
      results: type('number[][]').describe('list of results, see result_def.'),
      start: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdLocationMlCurrent = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/location/ml/current',
    tags: ['Sites Location'],
    summary: 'getSiteMachineLearningCurrentStat',
    description:
      'Get Machine Learning Current Stat\nFor each VBLE AP, it has ML model parameters (e.g. Path-loss-estimate, Intercept) as well as completion indicators (Level and PercentageComplete). For the completeness, ML takes N sample to finish its first level and use N*0.25 samples to complete each successive level. When a device is moved, the completeness will be reset as it has to re-learn.',
  })
  .input(type({ site_id: type('string.uuid'), 'map_id?': type('string') }))
  .output(
    type(type(type({})).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdLocationMlDefaults = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/location/ml/defaults',
    tags: ['Sites Location'],
    summary: 'getSiteDefaultPlfForModels',
    description: 'Get Default PLF for Models',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(
    type(type(type({})).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdLocationMlDeviceDeviceId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/location/ml/device/{device_id}',
    tags: ['Sites Location'],
    summary: 'overwriteSiteMlForDevice',
    description: 'Overwrite ML For Device',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(
    type(type(type({})).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdLocationMlDeviceDeviceId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/location/ml/device/{device_id}',
    tags: ['Sites Location'],
    summary: 'clearSiteMlOverwriteForDevice',
    description: 'Clear ML Overwrite for Device',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdLocationMlMapMapId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/location/ml/map/{map_id}',
    tags: ['Sites Location'],
    summary: 'overwriteSiteMlForMap',
    description: 'Overwrite ML For Map',
  })
  .input(type({ site_id: type('string.uuid'), map_id: type('string.uuid') }))
  .output(
    type(type(type({})).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdLocationMlMapMapId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/location/ml/map/{map_id}',
    tags: ['Sites Location'],
    summary: 'clearSiteMlOverwriteForMap',
    description: 'Clear ML Overwrite for Map',
  })
  .input(type({ site_id: type('string.uuid'), map_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdLocationMlResetMapMapId = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/location/ml/reset/map/{map_id}',
    tags: ['Sites Location'],
    summary: 'resetSiteMlStatsByMap',
    description: 'Reset ML Stats by Map',
  })
  .input(type({ site_id: type('string.uuid'), map_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdLocationMlUpdates = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/location/ml/updates',
    tags: ['Sites Location'],
    summary: 'getSiteMachineLearningEvents',
    description: 'Get Machine Learning Events',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'device_id?': type('string'),
      'map_ip?': type('string'),
      'client_type?': type('string'),
      'duration?': type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'interval?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      interval: 'number.integer',
      start: 'number.integer',
      updates: type(
        type(
          type({
            client_type: 'string',
            completed: 'number',
            int: 'number',
            level: 'number',
            ple: 'number',
            timestamp: 'number',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdMaps = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/maps',
    tags: ['Sites Maps'],
    summary: 'getSiteMaps',
    description: 'Get Site Maps',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(MapSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMaps = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/maps',
    tags: ['Sites Maps'],
    summary: 'createSiteMap',
    description: 'Create Site Map',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'created_time?': type('number'),
      'flags?': type({}).describe('name/val pair objects for location engine to use'),
      'for_site?': type('boolean'),
      'height?': type('number').describe('when type=image, height of the image map'),
      'height_m?': type('number'),
      'id?': type('string.uuid'),
      'latlng_br?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
        'when type=google, latitude / longitude of the bottom-right corner',
      ),
      'latlng_tl?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
        'when type=google, latitude / longitude of the top-left corner',
      ),
      'locked?': type('boolean').describe('whether this map is considered locked down'),
      'modified_time?': type('number'),
      'name?': type('string').describe('The name of the map'),
      'occupancy_limit?': type('number.integer'),
      'org_id?': type('string.uuid'),
      'orientation?': type('number').describe(
        'orientation of the map, 0 means up is north, 90 means up is west',
      ),
      'origin_x?': type('number').describe('the user-annotated x origin, pixels'),
      'origin_y?': type('number').describe('the user-annotated y origin, pixels'),
      'ppm?': type('number').describe('when type=image, pixels per meter'),
      'sitesurvey_path?': type(
        type(
          type({
            'coordinate?': 'string',
            'id?': 'string.uuid',
            'name?': 'string',
            'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .describe('sitesurvey_path'),
      'thumbnail_url?': type('string').describe(
        'when type=image, the url for the thumbnail image / preview',
      ),
      'type?': type("'image' | 'google'"),
      'url?': type('string').describe('when type=image, the url'),
      'use_auto_orientation?': type('boolean').describe(
        'whether this map uses autooreintation values or ignores them',
      ),
      'use_auto_placement?': type('boolean').describe(
        'whether this map uses autoplacement values or ignores them',
      ),
      'view?': type("'roadmap' | 'satellite' | 'hybrid' | 'terrain' | null").describe(
        'when type=google',
      ),
      'wall_path?': type({
        'coordinate?': 'string',
        'name?': 'string',
        'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
      }).describe('a JSON blob for wall definition (same format as wayfinding_path)'),
      'wayfinding?': type({
        'micello?': type({
          'account_key?': 'string',
          'default_level_id?': 'number.integer',
          'map_id?': 'string.uuid',
        }),
        'snap_to_path?': 'boolean',
      }).describe('properties related to wayfinding'),
      'wayfinding_path?': type({
        'coordinate?': 'string',
        'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
      }).describe('a JSON blob for wayfinding (using Dijkstra’s algorithm)'),
      'width?': type('number').describe('when type=image, width of the image map'),
      'width_m?': type('number'),
    }),
  )
  .output(MapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMapsImport = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/maps/import',
    tags: ['Sites Maps'],
    summary: 'importSiteMaps',
    description:
      'Import data from files is a multipart POST which has an file, an optional json, and an optional csv, to create floorplan, assign matching inventory to specific site, place ap if name or mac matches\n\n# CSV File Format\n```csv\nVendor AP name,Mist AP Mac\nUS Office AP-2 - 5c:5b:35:00:00:02,5c5b35000002\n``` ',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(
    type({
      aps: type(
        type(
          type({
            'action?':
              "'placed' | 'assigned-placed' | 'named-placed' | 'assigned-named-placed' | 'ignored'",
            'floorplan_id?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'height?': 'number',
            mac: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'map_id?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'orientation?': 'number',
            'reason?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'floorplans?': type(
        type(
          type({
            'action?': "'imported' | 'ignored'",
            'id?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'map_id?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'name?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'reason?': type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      site_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'summary?': type({
        num_ap_assigned: 'number',
        'num_inv_assigned?': 'number',
        'num_map_assigned?': 'number',
      }),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdMapsMapId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/maps/{map_id}',
    tags: ['Sites Maps'],
    summary: 'getSiteMap',
    description: 'Get Site Map Details',
  })
  .input(type({ site_id: type('string.uuid'), map_id: type('string.uuid') }))
  .output(MapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdMapsMapId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/maps/{map_id}',
    tags: ['Sites Maps'],
    summary: 'updateSiteMap',
    description: 'Update Site Map',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      map_id: type('string.uuid'),
      'created_time?': type('number'),
      'flags?': type({}).describe('name/val pair objects for location engine to use'),
      'for_site?': type('boolean'),
      'height?': type('number').describe('when type=image, height of the image map'),
      'height_m?': type('number'),
      'id?': type('string.uuid'),
      'latlng_br?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
        'when type=google, latitude / longitude of the bottom-right corner',
      ),
      'latlng_tl?': type({ 'lat?': 'string', 'lng?': 'string' }).describe(
        'when type=google, latitude / longitude of the top-left corner',
      ),
      'locked?': type('boolean').describe('whether this map is considered locked down'),
      'modified_time?': type('number'),
      'name?': type('string').describe('The name of the map'),
      'occupancy_limit?': type('number.integer'),
      'org_id?': type('string.uuid'),
      'orientation?': type('number').describe(
        'orientation of the map, 0 means up is north, 90 means up is west',
      ),
      'origin_x?': type('number').describe('the user-annotated x origin, pixels'),
      'origin_y?': type('number').describe('the user-annotated y origin, pixels'),
      'ppm?': type('number').describe('when type=image, pixels per meter'),
      'sitesurvey_path?': type(
        type(
          type({
            'coordinate?': 'string',
            'id?': 'string.uuid',
            'name?': 'string',
            'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .describe('sitesurvey_path'),
      'thumbnail_url?': type('string').describe(
        'when type=image, the url for the thumbnail image / preview',
      ),
      'type?': type("'image' | 'google'"),
      'url?': type('string').describe('when type=image, the url'),
      'use_auto_orientation?': type('boolean').describe(
        'whether this map uses autooreintation values or ignores them',
      ),
      'use_auto_placement?': type('boolean').describe(
        'whether this map uses autoplacement values or ignores them',
      ),
      'view?': type("'roadmap' | 'satellite' | 'hybrid' | 'terrain' | null").describe(
        'when type=google',
      ),
      'wall_path?': type({
        'coordinate?': 'string',
        'name?': 'string',
        'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
      }).describe('a JSON blob for wall definition (same format as wayfinding_path)'),
      'wayfinding?': type({
        'micello?': type({
          'account_key?': 'string',
          'default_level_id?': 'number.integer',
          'map_id?': 'string.uuid',
        }),
        'snap_to_path?': 'boolean',
      }).describe('properties related to wayfinding'),
      'wayfinding_path?': type({
        'coordinate?': 'string',
        'nodes?': type(type(MapNodeSchema).array()).and(type('unknown[] >= 0')),
      }).describe('a JSON blob for wayfinding (using Dijkstra’s algorithm)'),
      'width?': type('number').describe('when type=image, width of the image map'),
      'width_m?': type('number'),
    }),
  )
  .output(MapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdMapsMapId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/maps/{map_id}',
    tags: ['Sites Maps'],
    summary: 'deleteSiteMap',
    description: 'Delete Site Map',
  })
  .input(type({ site_id: type('string.uuid'), map_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMapsMapIdAutoOrient = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/maps/{map_id}/auto_orient',
    tags: ['Sites Maps'],
    summary: 'startSiteApAutoOrientation',
    description: 'This API is used to trigger a map for Auto orientation',
    successDescription: 'Map queued for auto orientation',
  })
  .input(type({ map_id: type('string.uuid'), site_id: type('string.uuid') }))
  .output(
    type({
      'state?': type("'Not Started' | 'Enqueued' | 'Oriented'").describe(
        'The state of auto orient for a given map derived from an Enum',
      ),
      'time_queued?': type('number').describe(
        'Time when auto orient process was last queued for this map',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdMapsMapIdAutoOrient = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/maps/{map_id}/auto_orient',
    tags: ['Sites Maps'],
    summary: 'deleteSiteApAutoOrientation',
    description: 'This API is called to force stop auto placement for a given map',
  })
  .input(type({ map_id: type('string.uuid'), site_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdMapsMapIdAutoPlacement = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/maps/{map_id}/auto_placement',
    tags: ['Sites Maps'],
    summary: 'getSiteApAutoplacement',
    description: 'This API is called to view the current status of auto placement for a given map.',
  })
  .input(type({ site_id: type('string.uuid'), map_id: type('string.uuid') }))
  .output(
    type({
      'estimated_time_left?': type('number').describe('estimate of the time to completion'),
      'state?': type("'Not Started' | 'In Progress' | 'Localized'").describe(
        'The state of autoplacement for a given map.',
      ),
      'time_queued?': type('number').describe(
        'Time when autoplacement process was last queued for this map',
      ),
      'time_stopped?': type('number').describe(
        'time when autoplacement finished whether complete or prematurely terminated.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMapsMapIdAutoPlacement = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/maps/{map_id}/auto_placement',
    tags: ['Sites Maps'],
    summary: 'runSiteApAutoplacement',
    description:
      'This API is called to trigger a map for auto placement. For auto placement feature to work, RTT-FTM data need to be collected from the APs on the map. This scan is disruptive and therefore the user must be notified of service disrution during the functioning of auto placement Repeated POST to this endpoint while a map is still running will be rejected.\n\nList of devices to provide suggestions for is an optional parameter that can be given to this API. This will provide autoplacement suggestions only for the devices specified. If no list of devices is provided, all APs asociated with that map are considered by default',
    successDescription: 'Autoplacement Process has begun for this map',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      map_id: type('string.uuid'),
      'device_ids?': type('string[]').describe('list of device macs'),
      'force_collection?': type('boolean').describe(
        '* If `force_collection`==`false`: the API Iattempts to start localization with existing data. \n* If `force_collection`==`true`: maintenance the API attempts to start orchestration.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdMapsMapIdAutoPlacement = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/maps/{map_id}/auto_placement',
    tags: ['Sites Maps'],
    summary: 'deleteSiteApAutoplacement',
    description: 'This API is called to force stop auto placement for a given map',
    successDescription: 'Autoplacement Process has stopped for this map',
  })
  .input(type({ site_id: type('string.uuid'), map_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMapsMapIdClearAutoOrient = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/maps/{map_id}/clear_auto_orient',
    tags: ['Sites Maps'],
    summary: 'clearSiteApAutoOrient',
    description:
      'This API is used to destroy the autoorientations of a map or subset of APs on a map.',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      map_id: type('string.uuid'),
      'device_ids?': type('string[]').describe('list of device macs'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMapsMapIdClearAutoplacement = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/maps/{map_id}/clear_autoplacement',
    tags: ['Sites Maps'],
    summary: 'clearSiteApAutoplacement',
    description:
      'This API is used to destroy the cached autoplacement locations of a map or subset of APs on a map.',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      map_id: type('string.uuid'),
      'device_ids?': type('string[]').describe('list of device macs'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMapsMapIdImage = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/maps/{map_id}/image',
    tags: ['Sites Maps'],
    summary: 'addSiteMapImage',
    description:
      'Add image map is a multipart POST which has an file (Image) and an optional json parameter',
  })
  .input(type({ site_id: type('string.uuid'), map_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdMapsMapIdImage = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/maps/{map_id}/image',
    tags: ['Sites Maps'],
    summary: 'deleteSiteMapImage',
    description: 'Delete Site Map Image',
  })
  .input(type({ site_id: type('string.uuid'), map_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMapsMapIdReplace = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/maps/{map_id}/replace',
    tags: ['Sites Maps'],
    summary: 'replaceSiteMapImage',
    description:
      'Replace Map Image\n\n\nThis works like an PUT where the image will be replaced. If transform is provided, all the locations of the objects on the map (AP, Zone, Vbeacon, Beacon) will be transformed as well (relative to the new Map)',
  })
  .input(type({ site_id: type('string.uuid'), map_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMapsMapIdRevertAutoOrient = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/maps/{map_id}/revert_auto_orient',
    tags: ['Sites Maps'],
    summary: 'revertSiteApAutoOrient',
    description:
      'This API is used to revert the orientations of a map or subset of APs on a map to the state before auto orientation.',
    deprecated: true,
  })
  .input(
    type({
      site_id: type('string.uuid'),
      map_id: type('string.uuid'),
      'device_ids?': type('string[]').describe('list of device macs'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMapsMapIdRevertAutoplacement = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/maps/{map_id}/revert_autoplacement',
    tags: ['Sites Maps'],
    summary: 'revertSiteApAutoplacement',
    description:
      'This API is used to revert the locations of a map or subset of APs on a map to the state before auto placement.',
    deprecated: true,
  })
  .input(
    type({
      site_id: type('string.uuid'),
      map_id: type('string.uuid'),
      'device_ids?': type('string[]').describe('list of device macs'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMapsMapIdSetMap = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/maps/{map_id}/set_map',
    tags: ['Sites Maps'],
    summary: 'bulkAssignSiteApsToMap',
    description:
      'This API can be used to assign a list of AP Macs associated with site_id to the specified map_id. Note that map_id must be associated with corresponding site_id. This API obeys the following rules \n1. if AP is unassigned to any Map, it gets associated with map_id \n2. Any moved APs are returned in the response \n3. If the AP is considered a locked AP, no action will be taken',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      map_id: type('string.uuid'),
      'device_ids?': type('string[]'),
    }),
  )
  .output(type({ 'locked?': 'string[]', 'moved?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMapsMapIdWayfindingImport = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/maps/{map_id}/wayfinding/import',
    tags: ['Sites Maps'],
    summary: 'importSiteWayfindings',
    description:
      'This imports the vendor map meta data into the Map JSON. This is required by the SDK and App in order to access/render the vendor Map properly.',
  })
  .input(type({ site_id: type('string.uuid'), map_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdMxedges = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/mxedges',
    tags: ['Sites MxEdges'],
    summary: 'getSiteMxEdges',
    description: 'Get Site Mist Edges',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(MxedgeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMxedges = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/mxedges',
    tags: ['Sites MxEdges'],
    summary: 'createSiteMxEdge',
    description: 'Create Site Mist Edge',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'magic?': type('string'),
      model: type('string'),
      'modified_time?': type('number'),
      'mxagent_registered?': type('boolean'),
      'mxcluster_id?': type('string.uuid').describe('MxCluster this MxEdge belongs to'),
      'mxedge_mgmt?': type({ 'mist_password?': 'string', 'root_password?': 'string' }),
      name: type('string'),
      'ntp_servers?': type('string[]'),
      'oob_ip_config?': type({
        'dns?': type('string[]').describe('if `type`=`static`'),
        'gateway?': type('string').describe('if `type`=`static`'),
        'ip?': type('string').describe('if `type`=`static`'),
        'netmask?': type('string').describe('if `type`=`static`'),
        'type?': "'static' | 'dhcp'",
      }).describe('ip configuration of the Mist Edge out-of-band management interface'),
      'org_id?': type('string.uuid'),
      'proxy?': type({ 'url?': type('string').describe('Proxy Configuration to talk to Mist') }),
      'services?': type('string[]').describe('list of services to run, tunterm only for now'),
      'tunterm_dhcpd_config?': type({
        'enabled?': 'boolean',
        'servers?': type('string[]').describe('list of DHCP servers; required if `type`==`relay`'),
        'type?': "'relay'",
      })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['enabled', 'servers', 'type'].includes(key) ||
              type({
                'enabled?': 'boolean',
                'servers?': type('string[]').describe(
                  'list of DHCP servers; required if `type`==`relay`',
                ),
                'type?': "'relay'",
              }).allows(value),
          ),
        )
        .describe('global and per-VLAN. The property key is the VLAN ID'),
      'tunterm_extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
        'The property key is a CIDR',
      ),
      'tunterm_igmp_snooping_config?': type({
        'enabled?': 'boolean',
        'querier?': type({
          'max_response_time?': type('number.integer').describe(
            'querier’s query response interval, in tenths-of-seconds',
          ),
          'mtu?': type('number.integer').describe(
            'the MTU we use (needed when forming large IGMPv3 Reports)',
          ),
          'query_interval?': type('number.integer').describe(
            'querier’s query interval, in seconds',
          ),
          'robustness?': type('number.integer >= 1 & number.integer <= 7').describe(
            'querier’s robustness ',
          ),
          'version?': type('number.integer').describe('querier’s maximum protocol version'),
        }),
        'vlan_ids?': type('number.integer[]').describe(
          'the list of vlans on which tunterm performs IGMP snooping',
        ),
      }),
      'tunterm_ip_config?': type({
        gateway: 'string',
        ip: type('string').describe('untagged VLAN'),
        netmask: 'string',
      }).describe('ip configuration of the Mist Tunnel interface'),
      'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
      'tunterm_other_ip_configs?': type({
        '[string]': type({ ip: 'string', netmask: 'string' }),
      }).describe('ip configs by VLAN ID. The property key is the VLAN ID'),
      'tunterm_port_config?': type({
        'downstream_ports?': type('string[]').describe(
          'list of ports to be used for downstream (to AP) purpose',
        ),
        'separate_upstream_downstream?': type('boolean').describe(
          'weather to separate upstream / downstream ports. default is false where all ports will be used.',
        ),
        'upstream_port_vlan_id?': type('number.integer').describe(
          'native VLAN id for upstream ports',
        ),
        'upstream_ports?': type('string[]').describe(
          'list of ports to be used for upstrea purpose (to LAN)',
        ),
      }).describe('ethernet port configurations'),
      'tunterm_registered?': type('boolean'),
      'tunterm_switch_config?': type({ 'enabled?': 'boolean' })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['enabled'].includes(key) ||
              type({
                'port_vlan_id?': 'number.integer',
                'vlan_ids?': type('number.integer | string').array(),
              }).allows(value),
          ),
        )
        .describe('if custom vlan settings are desired'),
      'versions?': type({ 'mxagent?': 'string', 'tuntnerm?': 'string' }),
    }),
  )
  .output(MxedgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdMxedgesMxedgeId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/mxedges/{mxedge_id}',
    tags: ['Sites MxEdges'],
    summary: 'getSiteMxEdge',
    description: 'get Site Mist Edge',
  })
  .input(type({ site_id: type('string.uuid'), mxedge_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdMxedgesMxedgeId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/mxedges/{mxedge_id}',
    tags: ['Sites MxEdges'],
    summary: 'updateSiteMxEdge',
    description: 'Update Site Mist Edge settings',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      mxedge_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'magic?': type('string'),
      model: type('string'),
      'modified_time?': type('number'),
      'mxagent_registered?': type('boolean'),
      'mxcluster_id?': type('string.uuid').describe('MxCluster this MxEdge belongs to'),
      'mxedge_mgmt?': type({ 'mist_password?': 'string', 'root_password?': 'string' }),
      name: type('string'),
      'ntp_servers?': type('string[]'),
      'oob_ip_config?': type({
        'dns?': type('string[]').describe('if `type`=`static`'),
        'gateway?': type('string').describe('if `type`=`static`'),
        'ip?': type('string').describe('if `type`=`static`'),
        'netmask?': type('string').describe('if `type`=`static`'),
        'type?': "'static' | 'dhcp'",
      }).describe('ip configuration of the Mist Edge out-of-band management interface'),
      'org_id?': type('string.uuid'),
      'proxy?': type({ 'url?': type('string').describe('Proxy Configuration to talk to Mist') }),
      'services?': type('string[]').describe('list of services to run, tunterm only for now'),
      'tunterm_dhcpd_config?': type({
        'enabled?': 'boolean',
        'servers?': type('string[]').describe('list of DHCP servers; required if `type`==`relay`'),
        'type?': "'relay'",
      })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['enabled', 'servers', 'type'].includes(key) ||
              type({
                'enabled?': 'boolean',
                'servers?': type('string[]').describe(
                  'list of DHCP servers; required if `type`==`relay`',
                ),
                'type?': "'relay'",
              }).allows(value),
          ),
        )
        .describe('global and per-VLAN. The property key is the VLAN ID'),
      'tunterm_extra_routes?': type({ '[string]': type({ 'via?': 'string' }) }).describe(
        'The property key is a CIDR',
      ),
      'tunterm_igmp_snooping_config?': type({
        'enabled?': 'boolean',
        'querier?': type({
          'max_response_time?': type('number.integer').describe(
            'querier’s query response interval, in tenths-of-seconds',
          ),
          'mtu?': type('number.integer').describe(
            'the MTU we use (needed when forming large IGMPv3 Reports)',
          ),
          'query_interval?': type('number.integer').describe(
            'querier’s query interval, in seconds',
          ),
          'robustness?': type('number.integer >= 1 & number.integer <= 7').describe(
            'querier’s robustness ',
          ),
          'version?': type('number.integer').describe('querier’s maximum protocol version'),
        }),
        'vlan_ids?': type('number.integer[]').describe(
          'the list of vlans on which tunterm performs IGMP snooping',
        ),
      }),
      'tunterm_ip_config?': type({
        gateway: 'string',
        ip: type('string').describe('untagged VLAN'),
        netmask: 'string',
      }).describe('ip configuration of the Mist Tunnel interface'),
      'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
      'tunterm_other_ip_configs?': type({
        '[string]': type({ ip: 'string', netmask: 'string' }),
      }).describe('ip configs by VLAN ID. The property key is the VLAN ID'),
      'tunterm_port_config?': type({
        'downstream_ports?': type('string[]').describe(
          'list of ports to be used for downstream (to AP) purpose',
        ),
        'separate_upstream_downstream?': type('boolean').describe(
          'weather to separate upstream / downstream ports. default is false where all ports will be used.',
        ),
        'upstream_port_vlan_id?': type('number.integer').describe(
          'native VLAN id for upstream ports',
        ),
        'upstream_ports?': type('string[]').describe(
          'list of ports to be used for upstrea purpose (to LAN)',
        ),
      }).describe('ethernet port configurations'),
      'tunterm_registered?': type('boolean'),
      'tunterm_switch_config?': type({ 'enabled?': 'boolean' })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['enabled'].includes(key) ||
              type({
                'port_vlan_id?': 'number.integer',
                'vlan_ids?': type('number.integer | string').array(),
              }).allows(value),
          ),
        )
        .describe('if custom vlan settings are desired'),
      'versions?': type({ 'mxagent?': 'string', 'tuntnerm?': 'string' }),
    }),
  )
  .output(MxedgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdMxedgesMxedgeId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/mxedges/{mxedge_id}',
    tags: ['Sites MxEdges'],
    summary: 'deleteSiteMxEdge',
    description: 'Delete Site Mist Edge',
  })
  .input(type({ site_id: type('string.uuid'), mxedge_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMxedgesMxedgeIdSupport = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/mxedges/{mxedge_id}/support',
    tags: ['Sites MxEdges'],
    summary: 'uploadSiteMxEdgeSupportFiles',
    description: 'Support / Upload Mist Edge support files',
  })
  .input(type({ site_id: type('string'), mxedge_id: type('string') }))
  .output(
    type({
      'created_time?': 'number.integer',
      'for_site?': 'boolean',
      'id?': 'string',
      'magic?': 'string',
      'model?': 'string',
      'modified_time?': 'number.integer',
      'mxagent_registered?': 'boolean',
      'mxcluster_id?': 'string.uuid',
      'name?': 'string',
      'org_id?': 'string',
      'services?': 'string[]',
      'site_id?': 'string',
      'status?': 'string',
      'tunterm_ip_config?': type({ 'gateway?': 'string', 'ip?': 'string', 'netmask?': 'string' }),
      'tunterm_port_config?': type({
        'downstream_ports?': 'string[]',
        'separate_upstream_downstream?': 'boolean',
        'upstream_ports?': 'string[]',
      }),
      'tunterm_registered?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdMxtunnelsMxtunnelIdPreemptAps = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/mxtunnels/{mxtunnel_id}/preempt_aps',
    tags: ['Sites MxTunnels'],
    summary: 'preemptSitesMxTunnel',
    description: 'To preempt AP’s which are not connected to preferred peer to the preferred peer',
  })
  .input(type({ site_id: type('string'), mxtunnel_id: type('string') }))
  .output(type({ preempted_aps: 'string[]' }).describe(''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdOtherdevices = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/otherdevices',
    tags: ['Sites Devices Others'],
    summary: 'getSiteOtherDevices',
    description: 'Get Site other devices (3rd party devices)',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'vendor?': type('string'),
      'mac?': type('string'),
      'serial?': type('string'),
      'model?': type('string'),
      'name?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(DeviceOtherSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdPcaps = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/pcaps',
    tags: ['Sites Pcaps'],
    summary: 'getSitePacketCaptures',
    description: 'Get a list of captures',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'client_mac?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      next: 'string',
      results: type(
        type(
          type({ 'ap_macs?': 'string[]', timestamp: 'number', type: 'string', url: 'string' }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      'total?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdPcapsCapture = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/pcaps/capture',
    tags: ['Sites Pcaps'],
    summary: 'getSiteCapturingStatus',
    description: 'Get Capturing status',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(
    type({
      'ap_mac?': 'string | null',
      'aps?': type('string[]').describe('List of target APs to capture packets'),
      'client_mac?': 'string | null',
      'duration?': 'number.integer',
      'failed?': type('string[]').describe('List of APs where configuration attempt failed'),
      'gateways?': type('string[]').describe(
        'List of target Gateways to capture packets if a gateway capture type is specified',
      ),
      id: type('string.uuid').describe('unique id for the capture'),
      'includes_mcast?': 'boolean',
      'max_num_packets?': type('number.integer').describe(
        'max number of packets configured by user',
      ),
      'max_pkt_len?': 'number.integer',
      'num_packets?': type('number.integer').describe(
        'total number of packets captured by all AP, not applicable for type [client, new_assoc]',
      ),
      'ok?': type('string[]').describe(
        'List of target APs successfully configured to capture packets',
      ),
      'radiotap_tcpdump_expression?': type('string').describe(
        'when `type`==`radiotap`, radiotap_tcpdump_expression expression provided by the user',
      ),
      'scan_tcpdump_expression?': type('string').describe(
        'when `type`==`scan`, scan_tcpdump_expression provided by the user',
      ),
      'ssid?': 'string | null',
      'started_time?': 'number.integer',
      'tcpdump_expression?': type('string').describe(
        'tcpdump expression provided by the user (common)',
      ),
      type: "'new_assoc' | 'client' | 'wired' | 'wireless' | 'radiotap' | 'gateway'",
      'wired_tcpdump_expression?': type('string').describe(
        'when `type`==`wired`, wired_tcpdump_expression provided by the user',
      ),
      'wireless_tcpdump_expression?': type('string').describe(
        'when `type`==`‘wireless’`, wireless_tcpdump_expression provided by the user',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdPcapsCapture = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/pcaps/capture',
    tags: ['Sites Pcaps'],
    summary: 'startSitePacketCapture',
    description:
      'Initiate a Packet Capture\n\nThe output will be available through websocket. As there can be multiple command issued against the same AP at the same time and the output all goes through the same websocket stream, session is introduced for demux.\n\n#### Subscribe to Device Command outputs\n`WS /api-ws/v1/stream`\n\n```json\n{\n    subscribe: "/sites/{site_id}/pcaps"\n}\n```\n#### Response (Wireless/RadioTap)\n```json\n{\n    "event": "data"\n    "channel": "/sites/:site_id/pcaps"\n    "data": {\n         "capture_id": "6b1be4fb-b239-44d9-9d3b-cb1ff3af1721",\n     "lost_messages": 0\n         "pcap_dict": {\n             "channel_frequency": 2412,\n             "channel": "1",\n             "datarate": "1.0 Mbps",\n             "rssi": -75, \n             "dst": "78:bd:bc:ca:0b:0a",\n             "src": "18:b8:1f:4c:91:c0",\n             "bssid": "18:b8:1f:4c:91:c0",\n             "frame_type": "Management", \n             "frame_subtype": "Probe Response", \n         "proto": "802.11", \n             "ap_mac": "d4:20:b0:81:99:2e", \n             "direction": "tx", \n             "timestamp": 1652246543, \n             "length": 416.0,\n             "interface": "radiotap",\n             "info": "1652246544.467733 1683216786us tsft 1.0 Mb/s 2412 MHz 11g -75dBm signal -82dBm noise antenna 0 Probe Response (ATTKmsWiVS) [1.0* 2.0* 5.5* 11.0* 18.0 24.0 36.0 54.0 Mbit] CH: 2, PRIVACY\\\\n",\n         }, \n        "pcap_raw": "1MOyoQIABAAAAAAAAAAAAP//AAABAAAAEEh7Yh5VBwCgAQAAoAEAAAAAKwBvCADAAQAAAIw7reCS2VNkAAAAABACbAmABLWuAAEAEBgAAwACAABQADoBeL28ygsKGLgfTJHAGLgfTJHAcIZ2WDlBJQAAAGQAERUACkFUVEttc1dpVlMBCIKEi5YkMEhsAwECBwZVUyABCx4gAQAjAhkAKgEEMgQMEhhgMBQBAAAPrAQBAAAPrAQBAAAPrAIMAAsFAQAbAABGBTIIAQAALRqtCR////8AAAAAAAAAAAAAAAAAAAAAAAAAAD0WAggVAAAAAAAAAAAAAAAAAAAAAAAAAH8IBAAIAAAAAEDdkwBQ8gQQSgABEBBEAAECEDsAAQMQRwAQn2481frn3KT+uGod2ERx+RAhAAtBcnJpcywgSW5jLhAjAApCR1cyMTAtNzAwECQACkJHVzIxMC03MDAQQgAKQkdXMjEwLTcwMBBUAAgABgBQ8gQAARARAA5BcnJpcyBXaXJlbGVzcxAIAAIgCBA8AAEBEEkABgA3KgABIN0JABAYAgEQHAAA3RgAUPICAQGEAAOkAAAnpAAAQkNeAGIyLwAzjakr"\n}\n```\n\n#### vResponse (Wired)\n```json\n{\n    "event": "data"\n    "channel": "/sites/67970e46-4e12-11e6-9188-0242ac110007/pcaps"\n    "data": {\n        "capture_id": "f039b1b4-a23e-48b2-906a-0da40524de73", \n        "pcap_dict": {\n             "dst_mac": "68:ec:c5:09:2e:87",\n             "src_mac": "8c:3b:ad:e0:47:40", \n             "vlan": 1, \n             "src_ip": "34.224.147.117", \n             "dst_ip": "192.168.1.55",\n             "dst_port": 51635, \n             "src_port": 443,\n             "proto": "TCP", \n             "ap_mac": "d4:20:b0:81:99:2e",\n             "direction": "tx", \n             "timestamp": 1652247615, \n             "length": 159.0, \n             "interface": "wired",\n             "info": "1652247616.007409 IP ec2-34-224-147-117.compute-1.amazonaws.com.https > ip-192-168-1-55.ec2.internal.51635: Flags [P.], seq 2192123968:2192124057, ack 4035166782, win 12, options [nop,nop,TS val 597467050 ecr 740580660], length 89\\\\n",\n             }, \n        "pcap_raw": "1MOyoQIABAAAAAAAAAAAAP//AAABAAAAQEx7YhMzAACfAAAAnwAAAGjsxQkuh4w7reBHQIEAAAEIAEUAAI1bLEAAKAZ/CiLgk3XAqAE3AbvJs4KpKEDwg8I+gBgADFf9AAABAQgKI5yfqiwkXTQXAwMAVKY5JopoKQrVEn0/3ld4YntctGEH/rTZuwtCvzSncFw71QJveJi9uxHs57KC8w9Apph3YvXJrmWg7M37+o+YV0KH/xmr626s5Bkhb3QhKOu+NoNEmA=="\n\n    }\n}\n```\n\n#### Stop Response (Wired/Wireless)\n```json\n{\n    "event": "data"\n    "channel": "/sites/67970e46-4e12-11e6-9188-0242ac110007/pcaps"\n    "data": {\n      "capture_id": "a2f7374d-6a70-41fd-8a3f-71e42573baaf", \n      "lost_messages": 0,\n      "pcap_dict": null\n    }\n}\n```',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(
    type({
      'ap_count?': 'number.integer',
      'aps?': 'string[]',
      'client_mac?': 'string | null',
      'duration?': 'number',
      'enabled?': 'boolean',
      'expiry?': 'number',
      'format?': 'string',
      id: 'string.uuid',
      'include_mcast?': 'boolean',
      'invalid_aps?': type({}),
      'max_pkt_len?': 'number.integer',
      'num_packets?': 'number.integer',
      org_id: 'string.uuid',
      'raw?': 'boolean',
      site_id: 'string.uuid',
      'ssid?': 'string | null',
      'tcpdump_parser_expression?': 'string | null',
      timestamp: 'number',
      type: 'string',
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdPcapsCapture = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/pcaps/capture',
    tags: ['Sites Pcaps'],
    summary: 'stopSitePacketCapture',
    description: 'Stop current capture',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdPsks = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/psks',
    tags: ['Sites Psks'],
    summary: 'getSitePsks',
    description: 'Get Site PSKs',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'ssid?': type('string'),
      'role?': type('string'),
      'name?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(PskSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdPsks = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/psks',
    tags: ['Sites Psks'],
    summary: 'createSitePsk',
    description: 'Create Site PSK',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'admin_sso_id?': type('string').describe('sso id for psk created from psk portal'),
      'created_time?': type('number'),
      'email?': type('string').describe('email to send psk expiring notifications to'),
      'expire_time?': type('number.integer | null').describe(
        'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
      ),
      'expiry_notification_time?': type('number.integer').describe(
        'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
      ),
      'id?': type('string.uuid'),
      'mac?': type('string').describe(
        'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
      ),
      'max_usage?': type('number.integer').describe(
        'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
      ),
      'modified_time?': type('number'),
      name: type('string'),
      'note?': type('string'),
      'notify_expiry?': type('boolean').describe(
        'If set to true, reminder notification will be sent when psk is about to expire',
      ),
      'notify_on_create_or_edit?': type('boolean').describe(
        'If set to true, notification will be sent when psk is created or edited',
      ),
      'old_passphrase?': type('string').describe(
        'previous passphrase of the PSK if it has been rotated',
      ),
      'org_id?': type('string.uuid'),
      passphrase: type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('passphrase of the PSK (8-63 character or 64 in hex)'),
      'role?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      ssid: type('string').describe('SSID this PSK should be applicable to'),
      'usage?': type("'multi' | 'single'"),
      'vlan_id?': type('number.integer').describe('VLAN for this PSK key'),
    }),
  )
  .output(PskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdPsks = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/psks',
    tags: ['Sites Psks'],
    summary: 'updateSitePsks',
    description: 'Update multi PSKs',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(PskSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdPsksImport = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/psks/import',
    tags: ['Sites Psks'],
    summary: 'importSitePsks',
    description:
      'Import PSK from CSV file or JSON\n\n## CSV File Format\n```csv\nPSK Import CSV File Format:\nname,ssid,passphrase,usage,vlan_id,mac\nCommon,warehouse,foryoureyesonly,single,35,a31425f31278\nJustin,reception,visible,multi,1002\n```',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(PskSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdPsksPskId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/psks/{psk_id}',
    tags: ['Sites Psks'],
    summary: 'getSitePsk',
    description: 'Get Site PSK Details',
  })
  .input(type({ site_id: type('string.uuid'), psk_id: type('string.uuid') }))
  .output(PskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdPsksPskId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/psks/{psk_id}',
    tags: ['Sites Psks'],
    summary: 'updateSitePsk',
    description: 'Update Site PSK',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      psk_id: type('string.uuid'),
      'admin_sso_id?': type('string').describe('sso id for psk created from psk portal'),
      'created_time?': type('number'),
      'email?': type('string').describe('email to send psk expiring notifications to'),
      'expire_time?': type('number.integer | null').describe(
        'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
      ),
      'expiry_notification_time?': type('number.integer').describe(
        'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
      ),
      'id?': type('string.uuid'),
      'mac?': type('string').describe(
        'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
      ),
      'max_usage?': type('number.integer').describe(
        'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
      ),
      'modified_time?': type('number'),
      name: type('string'),
      'note?': type('string'),
      'notify_expiry?': type('boolean').describe(
        'If set to true, reminder notification will be sent when psk is about to expire',
      ),
      'notify_on_create_or_edit?': type('boolean').describe(
        'If set to true, notification will be sent when psk is created or edited',
      ),
      'old_passphrase?': type('string').describe(
        'previous passphrase of the PSK if it has been rotated',
      ),
      'org_id?': type('string.uuid'),
      passphrase: type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('passphrase of the PSK (8-63 character or 64 in hex)'),
      'role?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      ssid: type('string').describe('SSID this PSK should be applicable to'),
      'usage?': type("'multi' | 'single'"),
      'vlan_id?': type('number.integer').describe('VLAN for this PSK key'),
    }),
  )
  .output(PskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdPsksPskId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/psks/{psk_id}',
    tags: ['Sites Psks'],
    summary: 'deleteSitePsk',
    description: 'Delete Site PSK',
  })
  .input(type({ site_id: type('string.uuid'), psk_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdRfdiags = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/rfdiags',
    tags: ['Sites Rfdiags'],
    summary: 'getSiteSiteRfdiagRecording',
    description: 'List RF Glass Recording',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(type(RfdiagResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdRfdiags = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/rfdiags',
    tags: ['Sites Rfdiags'],
    summary: 'startSiteRecording',
    description: 'Start RF Glass Recording',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'duration?': type('number.integer <= 180').describe(
        'recording length in seconds, max is 180. Default value is also 180.',
      ),
      'mac?': type('string').describe('if `type`==`client` or `asset`, mac of the device'),
      name: type('string').describe(
        'name of the recording, the name of the sdk client would be a good default choice',
      ),
      'sdkclient_id?': type('string.uuid').describe(
        'if `type`==`sdkclient`, sdkclient_id of this recording',
      ),
      type: type("'sdkclient' | 'client' | 'asset'").describe('sdkclient / client/ asset'),
    }),
  )
  .output(RfdiagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdRfdiagsRfdiagId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/rfdiags/{rfdiag_id}',
    tags: ['Sites Rfdiags'],
    summary: 'getSiteRfdiagRecording',
    description: 'Get RF Diage Recording Details',
  })
  .input(type({ site_id: type('string.uuid'), rfdiag_id: type('string.uuid') }))
  .output(RfdiagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdRfdiagsRfdiagId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/rfdiags/{rfdiag_id}',
    tags: ['Sites Rfdiags'],
    summary: 'updateSiteRfdiagRecording',
    description: 'Update Recording',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      rfdiag_id: type('string.uuid'),
      'duration?': type('number.integer <= 180').describe(
        'recording length in seconds, max is 180. Default value is also 180.',
      ),
      'mac?': type('string').describe('if `type`==`client` or `asset`, mac of the device'),
      name: type('string').describe(
        'name of the recording, the name of the sdk client would be a good default choice',
      ),
      'sdkclient_id?': type('string.uuid').describe(
        'if `type`==`sdkclient`, sdkclient_id of this recording',
      ),
      type: type("'sdkclient' | 'client' | 'asset'").describe('sdkclient / client/ asset'),
    }),
  )
  .output(RfdiagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdRfdiagsRfdiagId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/rfdiags/{rfdiag_id}',
    tags: ['Sites Rfdiags'],
    summary: 'deleteSiteRfdiagRecording',
    description: 'Delete Recording',
  })
  .input(type({ site_id: type('string.uuid'), rfdiag_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdRfdiagsRfdiagIdDownload = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/rfdiags/{rfdiag_id}/download',
    tags: ['Sites Rfdiags'],
    summary: 'downloadSiteRfdiagRecording',
    description: 'Download Recording\nDownload raw_events blob',
  })
  .input(type({ site_id: type('string.uuid'), rfdiag_id: type('string.uuid') }))
  .output(type('File').describe('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdRfdiagsRfdiagIdStop = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/rfdiags/{rfdiag_id}/stop',
    tags: ['Sites Rfdiags'],
    summary: 'stopSiteRfdiagRecording',
    description:
      'If the recording session is active for the given rfdiag_id, it will finish the recording. duration and end_time will be updated to reflect the correct values.',
  })
  .input(type({ site_id: type('string.uuid'), rfdiag_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdRoguesEventsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/rogues/events/count',
    tags: ['Sites Rogues'],
    summary: 'countSiteRogueEvents',
    description: 'Count Rogue Events',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type("'bssid' | 'ssid' | 'ap' | 'type'"),
      'type?': type("'honeypot' | 'lan' | 'others' | 'spoof'"),
      'ssid?': type('string'),
      'bssid?': type('string'),
      'ap_mac?': type('string'),
      'channel?': type('string'),
      'seen_on_lan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdRoguesEventsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/rogues/events/search',
    tags: ['Sites Rogues'],
    summary: 'searchSiteRogueEvents',
    description: 'Search Rogue Events',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'type?': type("'honeypot' | 'lan' | 'others' | 'spoof'"),
      'ssid?': type('string'),
      'bssid?': type('string'),
      'ap_mac?': type('string'),
      'channel?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'seen_on_lan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(EventsRogueSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdRoguesRogueBssid = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/rogues/{rogue_bssid}',
    tags: ['Sites Rogues'],
    summary: 'getSiteRogueAP',
    description: 'Get Rogue AP Details',
  })
  .input(
    type({ site_id: type('string.uuid'), rogue_bssid: type('string').and(/^[0-9a-fA-F]{12}$/) }),
  )
  .output(type({ manufacture: 'string', seen_as_client: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdRoguesRogueBssidDeauthClients = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/rogues/{rogue_bssid}/deauth_clients',
    tags: ['Sites Rogues'],
    summary: 'deauthSiteClientsConnectedToARogue',
    description: 'Send Deauth frame to clients connected to a Rogue AP',
  })
  .input(
    type({ site_id: type('string.uuid'), rogue_bssid: type('string').and(/^[0-9a-fA-F]{12}$/) }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdRrmCurrent = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/rrm/current',
    tags: ['Sites RRM'],
    summary: 'getSiteCurrentChannelPlanning',
    description: 'Get Current Channel Planning',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(RrmSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdRrmCurrentDevicesDeviceIdBandBand = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/rrm/current/devices/{device_id}/band/{band}',
    tags: ['Sites RRM'],
    summary: 'getSiteCurrentRrmConsiderationsForAnApOnASpecificBand',
    description: 'Get Current RRM Considerations for an AP on a Specific Band',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      band: type("'24' | '5' | '6'"),
    }),
  )
  .output(
    type({
      results: type(
        type(
          type({
            channel: 'number.integer',
            noise: 'number',
            'other_rssi?': type('number').describe(
              'the avg RSSI heard from other APs (that does NOT belongs to the same site)',
            ),
            'other_ssid?': type('string').describe(
              'SSID from other AP that we heard from with the max RSSI',
            ),
            util_score: type('number').describe(
              'utilization score, 0-1, lower means less utilization (cleaner RF)',
            ),
            util_score_non_wifi: type('number').describe(
              'non-wifi utilization score, 0-1, lower means less utilization (cleaner RF)',
            ),
            util_score_other: type('number').describe(
              'other utilization score, 0-1, lower means less utilization (cleaner RF)',
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdRrmEvents = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/rrm/events',
    tags: ['Sites RRM'],
    summary: 'getSiteRrmEvents',
    description: 'Get Site RRM Events',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      band: type("'24' | '5' | '6'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': type('string').describe(
        'the link to query next set of results. value is null if no next page exists.',
      ),
      results: type(
        type(
          type({
            ap_id: 'string.uuid',
            band: type("'24' | '5' | '6'").describe(''),
            bandwidth: type('20 | 40 | 80 | 160').describe('channel width for the band'),
            channel: type('number.integer').describe('channel for the band from rrm'),
            event: type(
              "'triggered-site-rrm' | 'interference-ap-co-channel' | 'rrm-radar' | 'scheduled-site-rrm' | 'interference-ap-non-wifi' | 'radar-detected' | 'neighbor-ap-down' | 'neighbor-ap-recovered'",
            ).describe(
              'schedule-site-rrm / triggered-site-rrm / interference-ap-co-channel / rrm-radar',
            ),
            power: type('number.integer').describe('tx power of the radio'),
            pre_bandwidth: type('0 | 20 | 40 | 80 | 160').describe(
              '(previously) channel width for the band , 0 means no previously available',
            ),
            pre_channel: type('number.integer').describe(
              '(previously) channel for the band, 0 means no previously available',
            ),
            pre_power: type('number').describe(
              '(previously) tx power of the radio, 0 means no previously available',
            ),
            pre_usage: 'string',
            timestamp: type('number').describe('timestamp of the event'),
            usage: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdRrmOptimize = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/rrm/optimize',
    tags: ['Sites RRM'],
    summary: 'optimizeSiteRrm',
    description: 'Optimize Site RRM',
  })
  .input(type({ site_id: type('string.uuid'), bands: type('string[]').describe('list of bands') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdRssizones = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/rssizones',
    tags: ['Sites Rssizones'],
    summary: 'getSiteRssiZones',
    description: 'Get RSSI Zone is RSSI-based',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(RssizoneSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdRssizones = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/rssizones',
    tags: ['Sites Rssizones'],
    summary: 'createSiteRssiZone',
    description: 'Create RSSI Zone',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'created_time?': type('number'),
      devices: type(
        type({ device_id: 'string.uuid', rssi: type('number.integer').describe('RSSI threshold') }),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('List of devices and the respective RSSI values to be considered in the zone'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'name?': type('string').describe('The name of the zone'),
      'org_id?': type('string.uuid'),
    }),
  )
  .output(RssizoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdRssizonesRssizoneId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/rssizones/{rssizone_id}',
    tags: ['Sites Rssizones'],
    summary: 'getSiteRssiZone',
    description: 'Get Site RSSI Zone details',
  })
  .input(type({ site_id: type('string.uuid'), rssizone_id: type('string.uuid') }))
  .output(type(RssizoneSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdRssizonesRssizoneId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/rssizones/{rssizone_id}',
    tags: ['Sites Rssizones'],
    summary: 'updateSiteRssiZone',
    description: 'Update Site RSSI Zone',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      rssizone_id: type('string.uuid'),
      'created_time?': type('number'),
      devices: type(
        type({ device_id: 'string.uuid', rssi: type('number.integer').describe('RSSI threshold') }),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('List of devices and the respective RSSI values to be considered in the zone'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'name?': type('string').describe('The name of the zone'),
      'org_id?': type('string.uuid'),
    }),
  )
  .output(RssizoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdRssizonesRssizoneId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/rssizones/{rssizone_id}',
    tags: ['Sites Rssizones'],
    summary: 'deleteSiteRssiZone',
    description: 'Delete Site RSSI Zone',
  })
  .input(type({ site_id: type('string.uuid'), rssizone_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSetting = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/setting',
    tags: ['Sites Setting'],
    summary: 'getSiteSetting',
    description: 'Get Site Settings',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(SiteSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdSetting = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/setting',
    tags: ['Sites Setting'],
    summary: 'updateSiteSettings',
    description: 'Update Site Settings',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'additional_config_cmds?': type('string[]').describe(
        'additional CLI commands to append to the generated switches config ',
      ),
      'analytic?': type({
        'enabled?': type('boolean').describe(
          'enable Advanced Analytic feature (using SUB-ANA license)',
        ),
      }),
      'ap_matching?': type({
        'enabled?': 'boolean',
        'rules?': type(
          type({
            'match_model?': 'string',
            'name?': 'string',
            'port_config?': type({ '[string]': ApPortConfigSchema }).describe(
              'The property key is the interface(s) (e.g. "eth1,eth2")',
            ),
          }),
        ).array(),
      }),
      'ap_port_config?': type({
        'model_specific?': type({
          '[string]': type({ '[string]': ApPortConfigSchema }).describe(
            'the property key is the interface(s) (e.g. "eth1,eth2")',
          ),
        }).describe('the property key is the AP model (e.g "AP32")'),
      }),
      'auto_placement?': type({
        'orientation?': 'number',
        'x?': 'number',
        'y?': 'number',
      }).describe("if we're able to determine its x/y/orientation, this will be populated"),
      'auto_preemption?': AutoPreemptionSchema,
      'auto_upgrade?': SiteAutoUpgradeSchema,
      'blacklist_url?': type('string'),
      'ble_config?': ApBleSchema,
      'config_auto_revert?': type('boolean').describe('whether to enable ap auto config revert'),
      'created_time?': type('number'),
      'device_updown_threshold?': type('number.integer >= 0 & number.integer <= 30').describe(
        'sending AP_DISCONNECTED event in device-updowns only if AP_CONNECTED is not seen within the threshold, in minutes',
      ),
      'dns_servers?': type('string[]').describe('list of NTP servers'),
      'dns_suffix?': type('string[]').describe('list of NTP servers'),
      'enable_channel_144?': type('boolean').describe(
        'whether to enable channel 144 (some older clients may not support it)',
      ),
      'engagement?': SiteEngagementSchema,
      'evpn_options?': JunosEvpnOptionsSchema,
      'flags?': type({ '[string]': 'string' }).describe(
        'name/val pair objects for location engine to use',
      ),
      'for_site?': type('boolean'),
      'gateway_additional_config_cmds?': type('string[]').describe(
        'additional CLI commands to append to the generated config for gateways\n\n**Note**: no check is done',
      ),
      'gateway_mgmt?': SiteGatewaySchema,
      'id?': type('string.uuid'),
      'led?': ApLedSchema,
      'modified_time?': type('number'),
      'mxedge?': type({ 'mist_das?': MxedgeDasSchema, 'radsec?': MxclusterRadsecSchema }).describe(
        'site mist edges form a cluster of radsecproxy servers',
      ),
      'mxedge_mgmt?': MxedgeMgmtSchema,
      'mxtunnels?': SiteMxtunnelSchema,
      'networks?': type({ '[string]': JunosNetworksSchema }).describe(
        'the property key is the network name',
      ),
      'ntp_servers?': type('string[]').describe('list of NTP servers'),
      'occupancy?': SiteOccupancyAnalyticsSchema,
      'org_id?': type('string.uuid'),
      'ospf_areas?': type({ '[string]': JunosOspfAreasSchema }).describe(
        'the property key is the OSPF area',
      ),
      'persist_config_on_device?': type('boolean').describe('whether to store the config on AP'),
      'port_usages?': type({ 'dynamic?': JunosPortUsagesDynamicSchema })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) => ['dynamic'].includes(key) || JunosPortUsagesSchema.allows(value),
          ),
        )
        .describe('the property key is the port usage name'),
      'proxy?': type({ 'url?': 'string' }).describe(
        'Proxy Configuration for APs and Site Edges to talk to Mist',
      ),
      'radio_config?': ApRadioSchema,
      'radius_config?': JunosRadiusConfigSchema,
      'remote_syslog?': RemoteSyslogSchema,
      'report_gatt?': type('boolean').describe(
        'whether AP should periodically connect to BLE devices and report GATT device info (device name, manufacturer name, serial number, battery %, temperature, humidity)',
      ),
      'rogue?': SiteRogueSchema,
      'rtsa?': type({
        'app_waking?': 'boolean',
        'disable_dead_reckoning?': 'boolean',
        'disable_pressure_sensor?': 'boolean',
        'enabled?': 'boolean',
        'track_asset?': type('boolean').describe('asset tracking related'),
      }).describe('managed mobility'),
      'simple_alert?': SimpleAlertSchema,
      'skyatp?': type({ 'enabled?': 'boolean', 'send_ip_mac_mapping?': 'boolean' }),
      'srx_app?': type({ 'enabled?': 'boolean' }),
      'ssh_keys?': type('string[]').describe(
        'when limit_ssh_access = true in Org Setting, list of SSH public keys provided by Mist Support to install onto APs (see Org:Setting)',
      ),
      'ssr?': SiteSsrSchema,
      'status_portal?': type({ 'enabled?': 'boolean', 'hostnames?': 'string[]' }),
      'switch_matching?': type({
        'additional_config_cmds?': type('string[]').describe(
          'additional CLI commands to append if this rule matches\nNOTE: no check is done',
        ),
        'enabled?': 'boolean',
        'rules?': type(
          type({
            'additionalProperty?': type('string').describe(
              'Property key is `match_name[x:y]`, where x and y are the first and the last characters of the string to match. Value is the string to match.',
            ),
            'match_model?': 'string',
            'name?': 'string',
            'port_config?': type({ '[string]': type({ 'usage?': 'string' }) }).describe(
              'Object key is a comma separated list of interface names or interface ranges (e.g. ge-0/0/0, ge-0/0/0-5)',
            ),
          }),
        ).array(),
      }),
      'switch_mgmt?': SiteSwitchSchema,
      'track_anonymous_devices?': type('boolean').describe(
        'whether to track anonymous BLE assets (requires ‘track_asset’ enabled)',
      ),
      'tunterm_monitoring?': type(SiteTuntermMonitoringSchema).array(),
      'tunterm_monitoring_disabled?': type('boolean'),
      'vars?': type({ '[string]': type('string').describe('the property key is the var name') }),
      'vna?': type({
        'enabled?': type('boolean').describe(
          'enable Virtual Network Assistant (using SUB-VNA license). This applied to AP / Switch / Gateway',
        ),
      }),
      'vrf_instances?': type({ '[string]': JunosVrfInstanceSchema }).describe(
        'the property key is the network name',
      ),
      'vrrp_groups?': type({ '[string]': JunosVrrpGroupSchema }).describe(
        'the property key is the vrrp group',
      ),
      'wan_vna?': type({ 'enabled?': 'boolean' }),
      'watched_station_url?': type('string'),
      'whitelist_url?': type('string'),
      'wids?': SiteWidsSchema,
      'wifi?': SiteWifiSchema,
      'wired_vna?': type({ 'enabled?': 'boolean' }),
      'zone_occupancy_alert?': SiteZoneOccupancyAlertSchema,
    }),
  )
  .output(SiteSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdSettingBlacklist = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/setting/blacklist',
    tags: ['Sites Setting'],
    summary: 'createSiteClientsBlocklist',
    description:
      'This endpoint is to provide list of client macs for annotation blacklist.\n\nRetrieve the current clients list `blacklist_url` under Site:Setting',
  })
  .input(type({ site_id: type('string.uuid'), macs: type('string[]') }))
  .output(type({ 'macs?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdSettingBlacklist = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/setting/blacklist',
    tags: ['Sites Setting'],
    summary: 'deleteSiteClientsBlocklist',
    description: 'Delete Site Blacklist Station Clients',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdSettingWatchedStation = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/setting/watched_station',
    tags: ['Sites Setting'],
    summary: 'createSiteWatchedStations',
    description:
      'This endpoint is to provide list of client macs for annotation as  watched station.\n\nRetrieve the current clients list from  `watched_station_url` under Site:Setting',
  })
  .input(type({ site_id: type('string.uuid'), macs: type('string[]') }))
  .output(type({ 'macs?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdSettingWatchedStation = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/setting/watched_station',
    tags: ['Sites Setting'],
    summary: 'deleteSiteWatchedStations',
    description: 'Delete Site Watched Station Clients',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdSettingWhitelist = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/setting/whitelist',
    tags: ['Sites Setting'],
    summary: 'createSiteClientsAllowlist',
    description:
      'This endpoint is to provide list of client macs for annotation as whitelist.\n\nRetrieve the current clients list from `whitelist_url` under Site:Setting',
  })
  .input(type({ site_id: type('string.uuid'), macs: type('string[]') }))
  .output(type({ 'macs?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdSettingWhitelist = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/setting/whitelist',
    tags: ['Sites Setting'],
    summary: 'deleteSiteClientsAllowlist',
    description: 'Delete Site Whitelist Station Clients',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSkyatpEventsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/skyatp/events/count',
    tags: ['Sites Skyatp'],
    summary: 'countSiteByDistringAttributesOfSkyatpEvents',
    description: 'Count by Distinct Attributes of Skyatp Events (WIP)',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type("'type' | 'mac' | 'device_mac' | 'threat_level'"),
      'type?': type('string'),
      'mac?': type('string'),
      'device_mac?': type('string'),
      'threat_level?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ip address?': type('string.ip.v4'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSkyatpEventsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/skyatp/events/search',
    tags: ['Sites Skyatp'],
    summary: 'searchSiteSkyatpEvents',
    description: 'Search Skyatp Events (WIP)',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'type?': type('string'),
      'mac?': type('string'),
      'device_mac?': type('string'),
      'threat_level?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ip address?': type('string.ip.v4'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(EventsSkyatpSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetricMetricClassifierClassifierSummary = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/classifier/{classifier}/summary',
    tags: ['Sites SLEs'],
    summary: 'getSiteSleClassifierDetails',
    description: 'Get SLE classifier details',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site' | 'ap' | 'switch' | 'gateway' | 'client'"),
      scope_id: type('string'),
      metric: type('string'),
      classifier: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(SleClassifierSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetricMetricClassifiers = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/classifiers',
    tags: ['Sites SLEs'],
    summary: 'getSiteSleMetricClassifiers',
    description: 'Get the list of classifiers for a specific metric',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site' | 'ap' | 'switch' | 'gateway' | 'client'"),
      scope_id: type('string'),
      metric: type('string'),
    }),
  )
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetricMetricHistogram = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/histogram',
    tags: ['Sites SLEs'],
    summary: 'getSiteSleHistogram',
    description: 'Get the histogram for the SLE metric',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site' | 'ap' | 'switch' | 'gateway' | 'client'"),
      scope_id: type('string'),
      metric: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(SleHistogramSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactSummary = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/impact-summary',
    tags: ['Sites SLEs'],
    summary: 'getSiteSleImpactSummary',
    description:
      'Get impact summary counts optionally filtered by classifier and failure type\n \n* Wireless SLE Fields: `wlan`, `device_type`, `device_os` ,`band`, `ap`, `server`, `mxedge`\n* Wired SLE Fields: `switch`, `client`, `vlan`, `interface`, `chassis`\n* WAN SLE Fields: `gateway`, `client`, `interface`, `chassis`, `peer_path`, `gateway_zones`',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site' | 'ap' | 'switch' | 'gateway' | 'client'"),
      scope_id: type('string'),
      metric: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'fields?': type(
        "'wlan' | 'device_type' | 'device_os' | 'band' | 'ap' | 'server' | 'mxedge' | 'switch' | 'client' | 'vlan' | 'interface' | 'chassis' | 'gateway' | 'peer_path' | 'gateway_zones'",
      ),
      'classifier?': type('string'),
    }),
  )
  .output(SleImpactSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedApplications = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/impacted-applications',
    tags: ['Sites SLEs'],
    summary: 'getSiteSleImpactedApplications',
    description:
      'For WAN SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site' | 'switch' | 'gateway'"),
      scope_id: type('string.uuid'),
      metric: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'classifier?': type('string'),
    }),
  )
  .output(SleImpactedApplicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedAps = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/impacted-aps',
    tags: ['Sites SLEs'],
    summary: 'getSiteSleImpactedAps',
    description:
      'For Wireless SLEs. Get list of impacted APs optionally filtered by classifier and failure type',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site'"),
      scope_id: type('string.uuid'),
      metric: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'classifier?': type('string'),
    }),
  )
  .output(SleImpactedApsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedChassis = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/impacted-chassis',
    tags: ['Sites SLEs'],
    summary: 'getSiteSleImpactedChassis',
    description:
      'For Wired and WAN SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site' | 'switch' | 'gateway'"),
      scope_id: type('string.uuid'),
      metric: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'classifier?': type('string'),
    }),
  )
  .output(SleImpactedChassisSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedClients = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/impacted-clients',
    tags: ['Sites SLEs'],
    summary: 'getSiteSleImpactedWiredClients',
    description:
      'For Wired SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site' | 'switch' | 'gateway'"),
      scope_id: type('string.uuid'),
      metric: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'classifier?': type('string'),
    }),
  )
  .output(SleImpactedClientsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedGateways = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/impacted-gateways',
    tags: ['Sites SLEs'],
    summary: 'getSiteSleImpactedGateways',
    description:
      'For WAN SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site'"),
      scope_id: type('string.uuid'),
      metric: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'classifier?': type('string'),
    }),
  )
  .output(SleImpactedGatewaysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedInterfaces = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/impacted-interfaces',
    tags: ['Sites SLEs'],
    summary: 'getSiteSleImpactedInterfaces',
    description:
      'For Wired and WAN SLEs. Get list of impacted interfaces optionally filtered by classifier and failure type',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site' | 'switch' | 'gateway'"),
      scope_id: type('string.uuid'),
      metric: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'classifier?': type('string'),
    }),
  )
  .output(SleImpactedInterfacesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedSwitches = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/impacted-switches',
    tags: ['Sites SLEs'],
    summary: 'getSiteSleImpactedSwitches',
    description:
      'For Wired SLEs. Get list of impacted switches optionally filtered by classifier and failure type',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site'"),
      scope_id: type('string.uuid'),
      metric: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'classifier?': type('string'),
    }),
  )
  .output(SleImpactedSwitchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedUsers = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/impacted-users',
    tags: ['Sites SLEs'],
    summary: 'getSiteSleImpactedWirelessClients',
    description:
      'For Wireless SLEs. Get list of impacted wireless users optionally filtered by classifier and failure type',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site' | 'ap'"),
      scope_id: type('string.uuid'),
      metric: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'classifier?': type('string'),
    }),
  )
  .output(SleImpactedUsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetricMetricSummary = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/summary',
    tags: ['Sites SLEs'],
    summary: 'getSiteSleSummary',
    description: ' Get the summary for the SLE metric',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site' | 'ap' | 'switch' | 'gateway' | 'client'"),
      scope_id: type('string'),
      metric: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(SleSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetricMetricThreshold = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/threshold',
    tags: ['Sites SLEs'],
    summary: 'getSiteSleThreshold',
    description: 'Get the SLE threshold',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site' | 'ap' | 'switch' | 'gateway' | 'client'"),
      scope_id: type('string'),
      metric: type('string'),
    }),
  )
  .output(SleThresholdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdSleScopeScopeIdMetricMetricThreshold = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/threshold',
    tags: ['Sites SLEs'],
    summary: 'replaceSiteSleThreshold',
    description: 'Replace the SLE threshold',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site' | 'ap' | 'switch' | 'gateway' | 'client'"),
      scope_id: type('string'),
      metric: type('string'),
      'default?': type('number'),
      'direction?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'maximum?': type('number'),
      'minimum?': type('number'),
      'threshold?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'units?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(SleThresholdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdSleScopeScopeIdMetricMetricThreshold = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metric/{metric}/threshold',
    tags: ['Sites SLEs'],
    summary: 'updateSiteSleThreshold',
    description: 'Update the SLE threshold',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site' | 'ap' | 'switch' | 'gateway' | 'client'"),
      scope_id: type('string'),
      metric: type('string'),
      'default?': type('number'),
      'direction?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'maximum?': type('number'),
      'minimum?': type('number'),
      'threshold?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'units?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(SleThresholdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSleScopeScopeIdMetrics = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/sle/{scope}/{scope_id}/metrics',
    tags: ['Sites SLEs'],
    summary: 'getSiteSlesMetrics',
    description: 'Get the list of metrics for the given scope',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      scope: type("'site' | 'ap' | 'switch' | 'gateway' | 'client'"),
      scope_id: type('string'),
    }),
  )
  .output(type({ enabled: 'string[]', supported: 'string[]' }).describe(''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSsrUpgradeUpgradeId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/ssr/upgrade/{upgrade_id}',
    tags: ['Sites Devices WAN Edges'],
    summary: 'getSiteSsrUpgrade',
    description: 'Get Specific Site SSR Upgrade',
  })
  .input(type({ site_id: type('string.uuid'), upgrade_id: type('string.uuid') }))
  .output(
    type({
      channel: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'device_type?': 'string',
      id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      status: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      targets: type({
        failed: 'string[]',
        queued: 'string[]',
        success: 'string[]',
        upgrading: 'string[]',
      }),
      versions: type({}),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdSsrDeviceIdUpgrade = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/ssr/{device_id}/upgrade',
    tags: ['Sites Devices WAN Edges'],
    summary: 'upgradeSiteSsr',
    description: 'Upgrade Site SSR device',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      device_id: type('string.uuid'),
      'channel?': type("'stable' | 'beta' | 'alpha'").describe('upgrade channel to follow'),
      'reboot_at?': type('number.integer').describe(
        'eboot start time in epoch seconds, default is start_time, -1 disables reboot',
      ),
      'start_time?': type('number.integer').describe(
        '128T firmware download start time in epoch seconds, default is now, -1 disables download',
      ),
      version: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('128T firmware version to upgrade (e.g. 5.3.0-93)'),
    }),
  )
  .output(SsrUpgradeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStats = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats',
    tags: ['Sites Stats'],
    summary: 'getSiteStats',
    description: 'Get Site Stats',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(StatsSiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsAppsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/apps/count',
    tags: ['Sites Applications'],
    summary: 'countSiteApps',
    description: 'Count by Distinct Attributes of Applications',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type(
        "'ap' | 'wcid' | 'ssid' | 'wlan_id app' | 'device_mac' | 'src_ip' | 'port_id' | 'app' | 'category' | 'service'",
      ),
      'device_mac?': type('string'),
      'app?': type('string'),
      'wired?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsAssets = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/assets',
    tags: ['Sites Stats'],
    summary: 'getSiteAssetsStats',
    description: 'Get Site Assets Stats',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(type(StatsAssetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsAssetsAssetId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/assets/asset_id',
    tags: ['Sites Stats'],
    summary: 'getSiteAssetStats',
    description: 'Get Site Asset Details',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(StatsAssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsAssetsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/assets/count',
    tags: ['Sites Assets'],
    summary: 'countSiteAssets',
    description: 'Count Asset by distinct field',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type(
        "'mac' | 'map_id' | 'ibeacon_uuid' | 'ibeacon_major' | 'ibeacon_minor' | 'eddystone_uid_namespace' | 'eddystone_uid_instance' | 'eddystone_url' | 'by' | 'name' | 'device_name'",
      ),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsAssetsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/assets/search',
    tags: ['Sites Assets'],
    summary: 'searchSiteAssets',
    description: 'Assets Search',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'mac?': type('string'),
      'map_id?': type('string.uuid'),
      'ibeacon_uuid?': type('string.uuid'),
      'ibeacon_major?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ibeacon_minor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'eddystone_uid_namespace?': type('string'),
      'eddystone_uid_instance?': type('string'),
      'eddystone_url?': type('string'),
      'device_name?': type('string'),
      'by?': type('string'),
      'name?': type('string'),
      'ap_mac?': type('string'),
      'beam?': type('string'),
      'rssi?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(StatsAssetSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsBeacons = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/beacons',
    tags: ['Sites Stats'],
    summary: 'getSiteBeaconsStats',
    description: 'Get Site Beacons Stats',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(type(StatsBeaconSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsBgpPeersCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/bgp_peers/count',
    tags: ['Sites Devices Utilities'],
    summary: 'countSiteBgpStats',
    description: 'Count BGP Stats',
  })
  .input(
    type({ site_id: type('string.uuid'), 'state?': type('string'), 'distinct?': type('string') }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsBgpPeersSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/bgp_peers/search',
    tags: ['Sites Devices Utilities'],
    summary: 'searchSiteBgpStats',
    description: 'Search BGP Stats',
    successDescription: 'Example response',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(
    type({
      'end?': 'number',
      'limit?': 'number.integer',
      'results?': type(StatsBgpSchema).array(),
      'start?': 'number',
      'total?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsCallsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/calls/count',
    tags: ['Sites Calls'],
    summary: 'countSiteCalls',
    description: 'Count by Distinct Attributes of Calls',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distrinct?': type("'mac'"),
      'app?': type('string'),
      'start?': type('string'),
      'end?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsCallsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/calls/search',
    tags: ['Sites Calls'],
    summary: 'searchSiteCalls',
    description: 'Search Calls',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'mac?': type('string'),
      'app?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      'end?': 'number',
      'limit?': 'number.integer',
      'next?': 'string',
      'results?': type(StatsCallSchema).array(),
      'start?': 'number',
      'total?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsClients = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/clients',
    tags: ['Sites Stats'],
    summary: 'getSiteClientsStats',
    description: 'Get Site All Clients Stats Details',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'wired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(type(StatsClientDetailSchema).or(StatsClientWiredSchema)).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsClientsClientMac = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/clients/{client_mac}',
    tags: ['Sites Stats'],
    summary: 'getSiteClientStats',
    description: 'Get Site Client Stats Details',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      client_mac: type('string').and(/^[0-9a-fA-F]{12}$/),
      'wired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(StatsClientDetailSchema).or(StatsClientWiredSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsDevices = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/devices',
    tags: ['Sites Devices Stats'],
    summary: 'getSiteDevicesStats',
    description: 'Get Site Devices Stats',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
      'type?': type("'ap' | 'switch' | 'gateways' | 'all'"),
      'status?': type("'all' | 'connected' | 'disconnected'"),
    }),
  )
  .output(
    type(
      type(type(StatsDeviceApSchema).or(StatsDeviceSwitchSchema)).or(StatsDeviceGatewaySchema),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsDevicesDeviceId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/devices/{device_id}',
    tags: ['Sites Devices Stats'],
    summary: 'getSiteDeviceStats',
    description: 'Get Site Device Stats Details',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type(type(StatsDeviceApSchema).or(StatsDeviceSwitchSchema)).or(StatsDeviceGatewaySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsDevicesDeviceIdClients = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/devices/{device_id}/clients',
    tags: ['Sites Devices Stats'],
    summary: 'getSiteAllClientsStatsByDevice',
    description: 'Get wireless client stat by Device',
  })
  .input(type({ site_id: type('string.uuid'), device_id: type('string.uuid') }))
  .output(type(StatsClientSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsDiscoveredAssets = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/discovered_assets',
    tags: ['Sites Stats'],
    summary: 'getSiteDiscoveredAssets',
    description:
      'Get Discovered BLE Assets\n\nGet a list of Discovered Assets that doesn’t match any of the Asset / Assetfilters',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(type(AssetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsDiscoveredSwitchMetricsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/discovered_switch_metrics/search',
    tags: ['Sites Stats'],
    summary: 'searchSiteDiscoveredSwitchesMetrics',
    description: 'Search Discovered Switch Metrics',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'scope?': type("'site' | 'switch'"),
      'type?': type(
        "'inactive_wired_vlans' | 'switch_ap_affinity' | 'poe_compliance' | 'version_compliance'",
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number',
      limit: 'number.integer',
      'next?': 'string',
      results: type(
        type({
          'details?': type({}),
          'org_id?': 'string',
          'scope?': 'string',
          'score?': 'number.integer',
          'site_id?': 'string',
          'timestamp?': 'number.integer',
          'type?': 'string',
        }),
      ).array(),
      start: 'number',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsDiscoveredSwitchesCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/discovered_switches/count',
    tags: ['Sites Stats'],
    summary: 'countSiteDiscoveredSwitches',
    description: 'Count Discovered Switches',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type("'system_name' | 'version' | 'model' | 'mgmt_addr'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number',
      limit: 'number.integer',
      percentage: 'number.integer',
      results: type(type(type({ count: 'number.integer', system_name: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsDiscoveredSwitchesMetrics = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/discovered_switches/metrics',
    tags: ['Sites Stats'],
    summary: 'getSiteDiscoveredSwitchesMetrics',
    description:
      'Discovered switches related metrics, lists related switch system names & details if not compliant',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'threshold?': type('string'),
      'system_name?': type('string'),
    }),
  )
  .output(
    type({
      inactive_wired_vlans: type({ details: type({}), score: 'number' }),
      poe_compliance: type({
        details: type({ total_aps: 'number.integer', total_power: 'number' }),
        score: 'number',
      }),
      switch_ap_affinity: type({
        details: type({ system_name: 'string[]', threshold: 'number' }),
        score: 'number',
      }),
      version_compliance: type({
        details: type({
          major_versions: type(
            type(
              type({ major_count: 'number', model: 'string', 'system_names?': 'string[]' }),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          total_switch_count: 'number.integer',
        }),
        score: 'number',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsDiscoveredSwitchesSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/discovered_switches/search',
    tags: ['Sites Stats'],
    summary: 'searchSiteDiscoveredSwitches',
    description: 'Search Discovered Switches',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'adopted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'system_name?': type('string'),
      'hostname?': type('string'),
      'vendor?': type('string'),
      'model?': type('string'),
      'version?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number',
      limit: 'number.integer',
      'next?': 'string',
      results: type(
        type(
          type({
            'adopted?': 'boolean',
            'aps?': type(
              type({
                'hostname?': 'string',
                'mac?': 'string',
                'poe_status?': 'boolean',
                'port?': 'string',
                'port_id?': 'string',
                'power_draw?': 'number',
                'when?': 'string',
              }),
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            'chassis_id?': 'string[]',
            'for_site?': 'boolean',
            model: 'string',
            org_id: 'string.uuid',
            site_id: 'string.uuid',
            system_desc: 'string',
            system_name: 'string',
            timestamp: 'number',
            vendor: 'string',
            version: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsFilteredAssets = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/filtered_assets',
    tags: ['Sites Assets'],
    summary: 'getSiteAssetsOfInterest',
    description: 'Get a list of BLE beacons that matches Asset or AssetFilter',
    successDescription: 'Example response',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'duration?': type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(AssetOfInterestSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsGatewaysMetrics = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/gateways/metrics',
    tags: ['Sites Stats'],
    summary: 'getSiteGatewayMetrics',
    description: 'Get Site Gateway Metrics',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(
    type({
      'config_success?': type('number').describe('config success score'),
      'version_compliance?': type({
        'major_version?': type({
          '[string]': type({ 'major_count?': 'number.integer', 'major_version?': 'string' }),
        }),
        'score?': 'number',
        'type?': 'string',
      }).describe('version compliance score, major version for gateway, type'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsMapsMapIdClients = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/maps/{map_id}/clients',
    tags: ['Sites Stats'],
    summary: 'getSiteClientsStatsByMap',
    description: 'Get Site Clients Stats By Map',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      map_id: type('string.uuid'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(type(StatsClientSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsMapsMapIdDiscoveredAssets = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/maps/{map_id}/discovered_assets',
    tags: ['Sites Stats'],
    summary: 'getSiteDiscoveredAssetByMap',
    description:
      'Get a list of BLE beacons that we discovered (whether they’re defined as assets or not)',
  })
  .input(type({ site_id: type('string.uuid'), map_id: type('string.uuid') }))
  .output(type(StatsAssetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsMapsMapIdSdkclients = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/maps/{map_id}/sdkclients',
    tags: ['Sites Stats'],
    summary: 'getSiteSdkStatsByMap',
    description: 'Get SdkClient Stats By Map',
  })
  .input(type({ site_id: type('string.uuid'), map_id: type('string.uuid') }))
  .output(type(StatsSdkclientSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsMapsMapIdUnconnectedClients = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/maps/{map_id}/unconnected_clients',
    tags: ['Sites Stats'],
    summary: 'getSiteUnconnectedClientStats',
    description: 'Unconnected Client Location',
  })
  .input(type({ site_id: type('string.uuid'), map_id: type('string.uuid') }))
  .output(type(StatsUnconnectedClientsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsMxedges = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/mxedges',
    tags: ['Sites Devices Stats'],
    summary: 'getSiteMxEdgesStats',
    description: 'Get Site MxEdges Stats',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(StatsMxedgeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsMxedgesMxedgeId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/mxedges/{mxedge_id}',
    tags: ['Sites Devices Stats'],
    summary: 'getSiteMxEdgeStats',
    description: 'Get One Site MxEdge Stats',
  })
  .input(type({ site_id: type('string.uuid'), mxedge_id: type('string.uuid') }))
  .output(StatsMxedgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsPortsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/ports/count',
    tags: ['Sites Devices Stats'],
    summary: 'countSiteByDisctinctAttributesOfSwitchPorts',
    description: 'Count by Distinct Attributes of Switch/Gateway Ports',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type(
        "'port_id' | 'port_mac' | 'full_duplex' | 'mac' | 'neighbor_mac' | 'neighbor_port_desc' | 'neighbor_system_name' | 'poe_disabled' | 'poe_mode' | 'poe_on' | 'speed' | 'up'",
      ),
      'full_duplex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mac?': type('string'),
      'neighbor_mac?': type('string'),
      'neighbor_port_desc?': type('string'),
      'neighbor_system_name?': type('string'),
      'poe_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'poe_mode?': type('string'),
      'poe_on?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'port_id?': type('string'),
      'port_mac?': type('string'),
      'power_draw?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'tx_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bytes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_bps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_mcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_bcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_mcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'speed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'stp_state?': type("'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'"),
      'stp_role?': type("'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'"),
      'auth_state?': type("'init' | 'authenticated' | 'authenticating' | 'held'"),
      'up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(type(type({ count: 'number.integer', mac: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsPortsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/ports/search',
    tags: ['Sites Devices Stats'],
    summary: 'searchSiteSwOrGwPorts',
    description: 'Search Switch / Gateway Ports',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'full_duplex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mac?': type('string'),
      'neighbor_mac?': type('string'),
      'neighbor_port_desc?': type('string'),
      'neighbor_system_name?': type('string'),
      'poe_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'poe_mode?': type('string'),
      'poe_on?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'port_id?': type('string'),
      'port_mac?': type('string'),
      'power_draw?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'tx_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bytes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_bps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_errors?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_errors?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_mcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_bcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_mcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'speed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'mac_limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'mac_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stp_state?': type("'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'"),
      'stp_role?': type("'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'"),
      'xcvr_part_number?': type('string'),
      'auth_state?': type("'init' | 'authenticated' | 'authenticating' | 'held'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      results: type(StatsSwitchPortSchema).array(),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsSdkclientsSdkclientId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/sdkclients/{sdkclient_id}',
    tags: ['Sites Stats'],
    summary: 'getSiteSdkStats',
    description: 'Get Detail Stats of a SdkClient',
  })
  .input(type({ site_id: type('string.uuid'), sdkclient_id: type('string.uuid') }))
  .output(StatsSdkclientDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsSwitchPortsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/switch_ports/count',
    tags: ['Sites Devices Stats'],
    summary: 'countSiteByDisctinctAttributesOfSwitchPorts',
    description: 'Count by Distinct Attributes of Switch/Gateway Ports',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type(
        "'port_id' | 'port_mac' | 'full_duplex' | 'mac' | 'neighbor_mac' | 'neighbor_port_desc' | 'neighbor_system_name' | 'poe_disabled' | 'poe_mode' | 'poe_on' | 'speed' | 'up'",
      ),
      'full_duplex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mac?': type('string'),
      'neighbor_mac?': type('string'),
      'neighbor_port_desc?': type('string'),
      'neighbor_system_name?': type('string'),
      'poe_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'poe_mode?': type('string'),
      'poe_on?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'port_id?': type('string'),
      'port_mac?': type('string'),
      'power_draw?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'tx_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bytes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_bps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_mcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_bcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_mcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'speed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'stp_state?': type("'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'"),
      'stp_role?': type("'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'"),
      'auth_state?': type("'init' | 'authenticated' | 'authenticating' | 'held'"),
      'up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(type(type({ count: 'number.integer', mac: 'string' })).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsSwitchPortsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/switch_ports/search',
    tags: ['Sites Devices Stats'],
    summary: 'searchSiteSwitchPorts',
    description: 'Search Switch / Gateway Ports',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'full_duplex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mac?': type('string'),
      'neighbor_mac?': type('string'),
      'neighbor_port_desc?': type('string'),
      'neighbor_system_name?': type('string'),
      'poe_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'poe_mode?': type('string'),
      'poe_on?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'port_id?': type('string'),
      'port_mac?': type('string'),
      'power_draw?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'tx_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bytes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_bps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_mcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tx_bcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_mcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rx_bcast_pkts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'speed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'stp_state?': type("'forwarding' | 'blocking' | 'learning' | 'listening' | 'disabled'"),
      'stp_role?': type("'designated' | 'backup' | 'alternate' | 'root' | 'root-prevented'"),
      'auth_state?': type("'init' | 'authenticated' | 'authenticating' | 'held'"),
      'up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      limit: 'number.integer',
      results: type(StatsSwitchPortSchema).array(),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsSwitchesMetrics = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/switches/metrics',
    tags: ['Sites Devices Switches'],
    summary: 'getSiteAdoptedSwitchesComplianceMetrics',
    description: 'Get version compliance metrics for managed or monitored switches\n',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(
    type({
      'version_compliance?': type({
        'details?': type({
          'major_versions?': type(
            type({
              'major_count?': 'number.integer',
              'major_version?': 'string',
              'model?': 'string',
              'system_names?': type(type({})).array(),
            }),
          ).array(),
        }),
        'score?': 'number.integer',
        'total_switch_count?': 'number.integer',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsWxrules = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/wxrules',
    tags: ['Sites Stats'],
    summary: 'getSiteWxRulesUsage',
    description: 'Get Wxlan Rule usage',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(StatsWxruleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsZones = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/zones',
    tags: ['Sites Stats'],
    summary: 'getSiteZonesStats',
    description: 'Get Zones Stats',
  })
  .input(type({ site_id: type('string.uuid'), 'map_id?': type('string') }))
  .output(type(StatsZoneSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdStatsZoneTypeZoneId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/stats/{zone_type}/{zone_id}',
    tags: ['Sites Stats'],
    summary: 'getSiteZoneStats',
    description: 'Get Detail Zone Stats',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      zone_type: type("'zones' | 'rssizones'"),
      zone_id: type('string.uuid'),
    }),
  )
  .output(StatsZoneDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/subscriptions',
    tags: ['Sites Subscriptions'],
    summary: 'SubscribeSite',
    description: 'Subscribe to Site Alarms',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdSubscriptions = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/subscriptions',
    tags: ['Sites Subscriptions'],
    summary: 'UnsubscribeSite',
    description: 'Unsubscribe to Site Alarms',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdSyntheticTest = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/synthetic_test',
    tags: ['Sites Synthetic Tests'],
    summary: 'getSiteSyntheticTestStatus',
    description: 'Get Synthetic Testing Status',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(
    type({
      'end_time?': 'number.integer',
      'id?': 'string',
      'report_url?': 'string',
      'start_time?': 'number.integer',
      'status?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdSyntheticTest = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/synthetic_test',
    tags: ['Sites Synthetic Tests'],
    summary: 'triggerSiteSyntheticTest',
    description: 'Trigger Synthetic Testing',
  })
  .input(type({ site_id: type('string.uuid'), 'email?': type('string') }))
  .output(type({ 'email?': 'string', 'id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdUisettings = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/uisettings',
    tags: ['Sites UI Settings'],
    summary: 'getSiteCurdSettings',
    description: 'CURD site UI settings',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(CurdUiSettingsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdUisettings = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/uisettings',
    tags: ['Sites UI Settings'],
    summary: 'createSiteCurdSettings',
    description: 'CURD site UI settings',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      created_time: type('number'),
      'defaultScopeId?': type('string'),
      'defaultScopeType?': type('string'),
      'defaultTimeRange?': type({
        'end?': 'number.integer',
        'endDate?': 'string',
        'interval?': 'string',
        'name?': 'string',
        'shortName?': 'string',
        'start?': 'number.integer',
        'usePreset?': 'boolean',
      }),
      description: type('string'),
      for_site: type('boolean'),
      id: type('string.uuid'),
      'isCustomDataboard?': type('boolean'),
      'isScopeLinked?': type('boolean'),
      'isTimeRangeLinked?': type('boolean'),
      modified_time: type('number'),
      'name?': type('string'),
      org_id: type('string.uuid'),
      purpose: type('string'),
      'tiles?': type(
        type(
          type({
            'chartBand?': 'string',
            'chartColor?': 'string',
            'chartDirection?': 'string',
            'chartRankBy?': 'string',
            'chartType?': 'string',
            'colspan?': 'number.integer',
            'column?': 'number.integer',
            'hideEmptyRows?': 'boolean',
            'id?': 'string',
            'metric?': type({ 'apiName?': 'string' }),
            'name?': 'string',
            'row?': 'number.integer',
            'rowspan?': 'number.integer',
            'scopeId?': 'string',
            'scopeType?': 'string',
            'sortedColumns?': 'unknown',
            'timeRange?': type({
              'end?': 'number',
              'endDate?': 'string',
              'interval?': 'string',
              'name?': 'string',
              'shortName?': 'string',
              'start?': 'number.integer',
              'usePreset?': 'boolean',
            }),
            'trendType?': 'string',
            'vizType?': 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(CurdUiSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdUisettingsDerived = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/uisettings/derived',
    tags: ['Sites UI Settings'],
    summary: 'getSiteDerivedCurdSetting',
    description: 'Get both site UI settings(for_site=true) and org UI settings (for_site=false)',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(CurdUiSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdUisettingsUisettingId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/uisettings/{uisetting_id}',
    tags: ['Sites UI Settings'],
    summary: 'getSiteCurdSetting',
    description: 'CURD site UI settings',
  })
  .input(type({ site_id: type('string.uuid'), uisetting_id: type('string.uuid') }))
  .output(CurdUiSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdUisettingsUisettingId = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/uisettings/{uisetting_id}',
    tags: ['Sites UI Settings'],
    summary: 'updateSiteCurdSetting',
    description: 'CURD site UI settings',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      uisetting_id: type('string.uuid'),
      created_time: type('number'),
      'defaultScopeId?': type('string'),
      'defaultScopeType?': type('string'),
      'defaultTimeRange?': type({
        'end?': 'number.integer',
        'endDate?': 'string',
        'interval?': 'string',
        'name?': 'string',
        'shortName?': 'string',
        'start?': 'number.integer',
        'usePreset?': 'boolean',
      }),
      description: type('string'),
      for_site: type('boolean'),
      id: type('string.uuid'),
      'isCustomDataboard?': type('boolean'),
      'isScopeLinked?': type('boolean'),
      'isTimeRangeLinked?': type('boolean'),
      modified_time: type('number'),
      'name?': type('string'),
      org_id: type('string.uuid'),
      purpose: type('string'),
      'tiles?': type(
        type(
          type({
            'chartBand?': 'string',
            'chartColor?': 'string',
            'chartDirection?': 'string',
            'chartRankBy?': 'string',
            'chartType?': 'string',
            'colspan?': 'number.integer',
            'column?': 'number.integer',
            'hideEmptyRows?': 'boolean',
            'id?': 'string',
            'metric?': type({ 'apiName?': 'string' }),
            'name?': 'string',
            'row?': 'number.integer',
            'rowspan?': 'number.integer',
            'scopeId?': 'string',
            'scopeType?': 'string',
            'sortedColumns?': 'unknown',
            'timeRange?': type({
              'end?': 'number',
              'endDate?': 'string',
              'interval?': 'string',
              'name?': 'string',
              'shortName?': 'string',
              'start?': 'number.integer',
              'usePreset?': 'boolean',
            }),
            'trendType?': 'string',
            'vizType?': 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(CurdUiSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdUisettingsUisettingId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/uisettings/{uisetting_id}',
    tags: ['Sites UI Settings'],
    summary: 'deleteSiteCurdSetting',
    description: 'CURD site UI settings',
  })
  .input(type({ site_id: type('string.uuid'), uisetting_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdVbeacons = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/vbeacons',
    tags: ['Sites vBeacons'],
    summary: 'getSiteVBeacons',
    description: 'Get Site Virtual Beacons',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(VbeaconSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdVbeacons = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/vbeacons',
    tags: ['Sites vBeacons'],
    summary: 'createSiteVBeacon',
    description: 'Create Virtual Beacon',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'major?': type('number.integer').describe('bluetooth tag major'),
      'map_id?': type('string.uuid').describe('map where the device belongs to'),
      'message?': type('string').describe(
        'a message that can be displayed when the sdkclient gets near the vbeacon',
      ),
      'minor?': type('number.integer').describe('bluetooth tag minor'),
      'modified_time?': type('number'),
      'name?': type('string').describe('name / label of the device'),
      'org_id?': type('string.uuid'),
      'power?': type('number.integer >= -30 & number.integer <= 100').describe(
        'required if `power_mode`==`custom`, -30 - 100, in dBm. For default power_mode, power = 4 dBm.',
      ),
      'power_mode?': type("'default' | 'custom'").describe('default / custom'),
      'url?': type('string').describe('URL to show, optional'),
      'uuid?': type('string.uuid').describe('bluetooth tag UUID'),
      'wayfinding_nodename?': type('string').describe(
        'the name to be used in wayfinding_path or wayfinding_grid blob',
      ),
      'x?': type('number').describe('x in pixel'),
      'y?': type('number').describe('y in pixel'),
    }),
  )
  .output(VbeaconSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdVbeaconsVbeaconId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/vbeacons/{vbeacon_id}',
    tags: ['Sites vBeacons'],
    summary: 'getSiteVBeacon',
    description: 'Get Site Virtual Beacon Details',
  })
  .input(type({ site_id: type('string.uuid'), vbeacon_id: type('string.uuid') }))
  .output(VbeaconSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdVbeaconsVbeaconId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/vbeacons/{vbeacon_id}',
    tags: ['Sites vBeacons'],
    summary: 'updateSiteVBeacon',
    description: 'Update Site Virtual Beacon',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      vbeacon_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'major?': type('number.integer').describe('bluetooth tag major'),
      'map_id?': type('string.uuid').describe('map where the device belongs to'),
      'message?': type('string').describe(
        'a message that can be displayed when the sdkclient gets near the vbeacon',
      ),
      'minor?': type('number.integer').describe('bluetooth tag minor'),
      'modified_time?': type('number'),
      'name?': type('string').describe('name / label of the device'),
      'org_id?': type('string.uuid'),
      'power?': type('number.integer >= -30 & number.integer <= 100').describe(
        'required if `power_mode`==`custom`, -30 - 100, in dBm. For default power_mode, power = 4 dBm.',
      ),
      'power_mode?': type("'default' | 'custom'").describe('default / custom'),
      'url?': type('string').describe('URL to show, optional'),
      'uuid?': type('string.uuid').describe('bluetooth tag UUID'),
      'wayfinding_nodename?': type('string').describe(
        'the name to be used in wayfinding_path or wayfinding_grid blob',
      ),
      'x?': type('number').describe('x in pixel'),
      'y?': type('number').describe('y in pixel'),
    }),
  )
  .output(VbeaconSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdVbeaconsVbeaconId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/vbeacons/{vbeacon_id}',
    tags: ['Sites vBeacons'],
    summary: 'deleteSiteVBeacon',
    description: 'Delete Site Virtual Beacon',
  })
  .input(type({ site_id: type('string.uuid'), vbeacon_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWebhooks = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/webhooks',
    tags: ['Sites Webhooks'],
    summary: 'getSiteWebhooks',
    description: 'Get Site Webhooks',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(WebhookSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdWebhooks = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/webhooks',
    tags: ['Sites Webhooks'],
    summary: 'createSiteWebhook',
    description:
      'Webhook defines a webhook, modeled after [github’s model](https://developer.github.com/webhooks/).\n\nThere is two types of webhooks:\n* webhooks ([examples](https://www.postman.com/juniper-mist/workspace/mist-systems-s-public-workspace/folder/224925-be01e694-7253-4195-8563-78e2a745e114))\n* raw data webhooks ([examples](https://www.postman.com/juniper-mist/workspace/mist-systems-s-public-workspace/folder/224925-e2d5d5f8-4bdb-4efc-93e4-90f4b33d0b2b))\n\n##### Webhooks\nWebhooks can be configured at the org level (subset of topics only) and at the site level. It is possible to have multiple topics in the same webhook configuration and/or to have multiple webhooks configured at the same time.\n\n##### Client Raw Data Webhooks\nRaw data webhooks are a special subset of webhooks that provide insight into raw data packets emitted by a client, identified by their advertising MAC address (assets, discovered ble, connected wifi, unconnected wifi). The data that client raw data webhooks encompasses are reporting AP information, RSSI Data, and any special packets/telemetry packets that the client may emit. Note that client raw webhooks are the raw data coming from the client and do not contain the X,Y location data of the client. In order to get the location data for a client please see our location webhooks. Clients can be identified uniquely across these client raw data topics and location webhook topic using MAC address as the Unique identifier (client identifier).\n\n###### Client Raw Data Webhooks Topics\nTopics that correspond to client raw data for different client types. \n* `asset-raw-rssi` - Raw data from packets emitted by named and filtered assets \n* `discovered-raw-rssi` - Raw data from packets emitted by passive BLE devices \n* `wifi-conn-raw` - Raw data from packets emitted by connected devices \n* `wifi-unconn-raw` - Raw data from packets emitted by unconnected devices (passive)\n\n###### Rules for configuring client raw data webhooks\n1. Only one instance of a webhook object containing a client raw data webhook topic is allowed. (a site level entry will override an org level entry for the client raw data webhook topic in question)\n2. Only one client raw data webhook topic is allowed per `http-post` message to webhooks api\n',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'created_time?': type('number'),
      'enabled?': type('boolean').describe('whether webhook is enabled'),
      'for_site?': type('boolean'),
      'headers?': type(type({}))
        .or('null')
        .describe(
          'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
        ),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'name?': type('string | null').describe('name of the webhook'),
      'org_id?': type('string.uuid'),
      'secret?': type('string | null').describe(
        'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
      ),
      'splunk_token?': type('string | null').describe(
        'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
      ),
      'topics?': type(
        type.enumerated(
          'alarms',
          'asset-raw',
          'asset-raw-rssi',
          'audits',
          'client-join',
          'client-sessions',
          'device-events',
          'device-updowns',
          'discovered-raw-rssi',
          'location',
          'mxedge-events',
          'nac-sessions',
          'occupancy-alerts',
          'rssizone',
          'sdkclient-scan-data',
          'vbeacon',
          'wifi-conn-raw',
          'wifi-unconn-raw',
          'zone',
        ),
      )
        .array()
        .describe(
          'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
        ),
      'type?': type("'http-post' | 'splunk' | null").describe(
        'http-post (default) / splunk / google-pubsub / aws-sns',
      ),
      'url?': type('string | null'),
      'verify_cert?': type('boolean').describe(
        'when url uses HTTPS, whether to verify the certificate',
      ),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/webhooks/{webhook_id}',
    tags: ['Sites Webhooks'],
    summary: 'getSiteWebhook',
    description: 'Get Site Webhook Details',
  })
  .input(type({ site_id: type('string.uuid'), webhook_id: type('string.uuid') }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdWebhooksWebhookId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/webhooks/{webhook_id}',
    tags: ['Sites Webhooks'],
    summary: 'updateSiteWebhook',
    description: 'Update Site Webhook',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      webhook_id: type('string.uuid'),
      'created_time?': type('number'),
      'enabled?': type('boolean').describe('whether webhook is enabled'),
      'for_site?': type('boolean'),
      'headers?': type(type({}))
        .or('null')
        .describe(
          'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
        ),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      'name?': type('string | null').describe('name of the webhook'),
      'org_id?': type('string.uuid'),
      'secret?': type('string | null').describe(
        'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
      ),
      'splunk_token?': type('string | null').describe(
        'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
      ),
      'topics?': type(
        type.enumerated(
          'alarms',
          'asset-raw',
          'asset-raw-rssi',
          'audits',
          'client-join',
          'client-sessions',
          'device-events',
          'device-updowns',
          'discovered-raw-rssi',
          'location',
          'mxedge-events',
          'nac-sessions',
          'occupancy-alerts',
          'rssizone',
          'sdkclient-scan-data',
          'vbeacon',
          'wifi-conn-raw',
          'wifi-unconn-raw',
          'zone',
        ),
      )
        .array()
        .describe(
          'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
        ),
      'type?': type("'http-post' | 'splunk' | null").describe(
        'http-post (default) / splunk / google-pubsub / aws-sns',
      ),
      'url?': type('string | null'),
      'verify_cert?': type('boolean').describe(
        'when url uses HTTPS, whether to verify the certificate',
      ),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/webhooks/{webhook_id}',
    tags: ['Sites Webhooks'],
    summary: 'deleteSiteWebhook',
    description: 'Delete Site Webhook',
  })
  .input(type({ site_id: type('string.uuid'), webhook_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdWebhooksWebhookIdPing = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/webhooks/{webhook_id}/ping',
    tags: ['Sites Webhooks'],
    summary: 'pingSiteWebhook',
    description: 'send a Ping event to the webhook',
  })
  .input(type({ site_id: type('string.uuid'), webhook_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWiredClientsCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/wired_clients/count',
    tags: ['Sites Wired Clients'],
    summary: 'countSiteClientsWired',
    description: 'Count by Distinct Attributes of Clients',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'distinct?': type("'port_id' | 'vlan' | 'mac'"),
      'mac?': type('string'),
      'device_mac?': type('string'),
      'port_id?': type('string'),
      'vlan?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      distinct: 'string',
      end: 'number.integer',
      limit: 'number.integer',
      results: type(
        type(
          type({ count: 'number.integer' }).narrow((data) =>
            Object.entries(data).every(
              ([key, value]) => ['count'].includes(key) || type('string').allows(value),
            ),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWiredClientsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/wired_clients/search',
    tags: ['Sites Wired Clients'],
    summary: 'searchSiteClientsWired',
    description: 'Search Wired Clients',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'device_mac?': type('string'),
      'mac?': type('string'),
      'port_id?': type('string'),
      'vlan?': type('string'),
      'ip address?': type('string.ip.v4'),
      'manufacture?': type('string'),
      'text?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number',
      limit: 'number.integer',
      'next?': 'string',
      results: type(type(WiredClientResponseSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWlans = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/wlans',
    tags: ['Sites Wlans'],
    summary: 'getSiteWlans',
    description: 'Get Site WLANs',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(WlanSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdWlans = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/wlans',
    tags: ['Sites Wlans'],
    summary: 'createSiteWlan',
    description: 'Create Site WLAN',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'acct_interim_interval?': type('number.integer >= 0 & number.integer <= 65535').describe(
        'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
      ),
      'acct_servers?': type(AcctServerSchema)
        .array()
        .describe(
          'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
        ),
      'airwatch?': WlanAirwatchSchema,
      'allow_ipv6_ndp?': type('boolean').describe(
        'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
      ),
      'allow_mdns?': type('boolean').describe(
        'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
      ),
      'allow_ssdp?': type('boolean').describe(
        'only applicable when `limit_bcast`==`tru`e, which allows SSDP',
      ),
      'ap_ids?': type('string.uuid[] | null').describe('list of device ids'),
      'app_limit?': type({
        'apps?': type({}).describe(
          'map from app key to bandwidth in kbps. app key defined in Get Application List',
        ),
        'enabled?': 'boolean',
        'wxtag_ids?': type({}).describe(
          'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps',
        ),
      }).describe('bandwidth limiting for apps (applies to up/down)'),
      'app_qos?': WlanAppQosSchema,
      'apply_to?': type("'site' | 'wxtags' | 'aps' | null"),
      'arp_filter?': type('boolean').describe('whether to enable smart arp filter'),
      'auth?': WlanAuthSchema,
      'auth_server_selection?': type("'ordered' | 'unordered' | null").describe(
        'When ordered, AP will prefer and go back to the first server if possible',
      ),
      'auth_servers?': type(AuthServerSchema)
        .array()
        .describe(
          'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
        ),
      'auth_servers_nas_id?': type('string | null').describe(
        'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
      ),
      'auth_servers_nas_ip?': type('string | null').describe('optional, NAS-IP-ADDRESS to use'),
      'auth_servers_retries?': type('number.integer').describe('radius auth session retries'),
      'auth_servers_timeout?': type('number.integer').describe('radius auth session timeout'),
      'band?': type('string').describe(
        '`band` is deprecated and kept for backward compability. Use bands instead',
      ),
      'band_steer?': type('boolean').describe(
        'whether to enable band_steering, this works only when band==both',
      ),
      'band_steer_force_band5?': type('boolean').describe(
        'force dual-band capable client to connect to 5G',
      ),
      'bands?': type("'24' | '5' | '6'")
        .array()
        .describe('list of radios that the wlan should apply to'),
      'block_blacklist_clients?': type('boolean').describe(
        'whether to block the clients in the blacklist (up to first 256 macs)',
      ),
      'bonjour?': WlanBonjourSchema,
      'cisco_cwa?': WlanCiscoCwaSchema,
      'client_limit_down?': type('number.integer').describe('kbps'),
      'client_limit_down_enabled?': type('boolean').describe(
        'if downlink limiting per-client is enabled',
      ),
      'client_limit_up?': type('number.integer').describe('kbps'),
      'client_limit_up_enabled?': type('boolean').describe(
        'if uplink limiting per-client is enabled',
      ),
      'coa_servers?': type(type(CoaServerSchema).array())
        .or('null')
        .describe('list of COA (change of authorization) servers, optional'),
      'created_time?': type('number'),
      'disable_11ax?': type('boolean').describe('some old WLAN drivers may not be compatible'),
      'disable_ht_vht_rates?': type('boolean').describe('to disable ht or vht rates'),
      'disable_uapsd?': type('boolean').describe('whether to disable U-APSD'),
      'disable_v1_roam_notify?': type('boolean').describe(
        'disable sending v2 roam notification messages',
      ),
      'disable_v2_roam_notify?': type('boolean').describe(
        'disable sending v2 roam notification messages',
      ),
      'disable_wmm?': type('boolean').describe('whether to disable WMM'),
      'dns_server_rewrite?': type(
        type({
          'enabled?': 'boolean',
          'radius_groups?': type({}).describe(
            'map between radius_group and the desired DNS server (IPv4 only)',
          ),
        }),
      )
        .or('null')
        .describe(
          'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
        ),
      'dtim?': type('number.integer'),
      'dynamic_psk?': type(
        type({
          'default_psk?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
            .describe('default PSK to use if cloud WLC is not available, 8-63 characters'),
          'default_vlan_id?': 'number.integer | null',
          'enabled?': 'boolean',
          'source?': "'radius' | 'cloud_psks'",
          'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null').array(),
        }),
      )
        .or('null')
        .describe(
          'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
        ),
      'dynamic_vlan?': type(
        type({
          'default_vlan_id?': type('number.integer >= 1 & number.integer <= 4094 | null').describe(
            'vlan_id to use when there’s no match from RADIUS',
          ),
          'enabled?': type('boolean').describe('whether to enable dynamic vlan'),
          'local_vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
            .array()
            .describe('vlan_ids to be locally bridged'),
          'type?': type("'standard' | 'airespace-interface-name' | null").describe(
            'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
          ),
          'vlans?': type({ '[string]': 'string' }).describe(
            'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
          ),
        }),
      )
        .or('null')
        .describe('for 802.1x'),
      'enable_local_keycaching?': type('boolean').describe('enable AP-AP keycaching via multicast'),
      'enable_wireless_bridging?': type('boolean').describe(
        'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
      ),
      'enabled?': type('boolean').describe('if this wlan is enabled'),
      'for_site?': type('boolean'),
      'hide_ssid?': type('boolean').describe('whether to hide SSID in beacon'),
      'hostname_ie?': type('boolean').describe(
        'include hostname inside IE in AP beacons / probe responses',
      ),
      'hotspot20?': WlanHotspot20Schema,
      'id?': type('string.uuid'),
      'interface?': type(
        "'all' | 'eth0' | 'eth1' | 'eth2' | 'eth3' | 'wxtunnel' | 'mxtunnel' | 'site_mxedge'",
      ).describe('where this WLAN will be connected to'),
      'isolation?': type('boolean').describe('whether to allow clients to talk to each other'),
      'l2_isolation?': type('boolean').describe(
        'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
      ),
      'legacy_overds?': type('boolean').describe(
        'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
      ),
      'limit_bcast?': type('boolean').describe(
        'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
      ),
      'limit_probe_response?': type('boolean').describe(
        'limit probe response base on some heuristic rules',
      ),
      'max_idletime?': type('number.integer >= 60 & number.integer <= 86400').describe(
        'max idle time in seconds',
      ),
      'mist_nac?': type({
        'enabled?': type('boolean').describe(
          'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
        ),
      }),
      'modified_time?': type('number'),
      'msp_id?': type('string.uuid'),
      'mxtunnel?': type({}).describe(
        'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
      ),
      'mxtunnel_id?': type('string.uuid | null').describe(
        'when `interface`=`mxtunnel`, id of the Mist Tunnel',
      ),
      'mxtunnel_name?': type('string | null').describe(
        'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
      ),
      'no_static_dns?': type('boolean').describe(
        'whether to only allow client to use DNS that we’ve learned from DHCP response',
      ),
      'no_static_ip?': type('boolean').describe(
        'whether to only allow client that we’ve learned from DHCP exchange to talk',
      ),
      'org_id?': type('string.uuid'),
      'portal?': WlanPortalSchema,
      'portal_allowed_hostnames?': type('string[]').describe(
        'list of hostnames without http(s):// (matched by substring)',
      ),
      'portal_allowed_subnets?': type('string[]').describe('list of CIDRs'),
      'portal_api_secret?': type('string | null').describe(
        'api secret (auto-generated) that can be used to sign guest authorization requests',
      ),
      'portal_denied_hostnames?': type('string[]').describe(
        'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
      ),
      'portal_image?': type('string.url | null').describe('Url of portal background image'),
      'portal_sso_url?': type('string | null'),
      'portal_template_url?': type('string | null').describe(
        'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
      ),
      'qos?': type({
        'class?': "'background' | 'best_effort' | 'video' | 'voice'",
        'overwrite?': type('boolean').describe('whether to overwrite QoS'),
      }),
      'radsec?': RadsecSchema,
      'rateset?': type({ '5?': WlanDataratesSchema, '24?': WlanDataratesSchema }),
      'roam_mode?': type("'none' | 'NONE' | 'OKC' | '11r' | null"),
      'schedule?': type({
        'enabled?': 'boolean',
        'hours?': type({}).describe(
          'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
        ),
      }).describe('WLAN operating schedule, default is disabled'),
      'sle_excluded?': type('boolean').describe('whether to exclude this WLAN from SLE metrics'),
      ssid: type('string').describe('the name of the SSID'),
      'template_id?': type('string.uuid | null'),
      'thumbnail?': type('string.url | null').describe('Url of portal background image thumbnail'),
      'use_eapol_v1?': type('boolean').describe(
        'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
      ),
      'vlan_enabled?': type('boolean').describe('if vlan tagging is enabled'),
      'vlan_id?': type('number.integer >= 1 & number.integer <= 4094 | null'),
      'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
        .array()
        .describe('list of VLAN ids'),
      'vlan_pooling?': type('boolean').describe(
        'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
      ),
      'wlan_limit_down?': type('number.integer').describe('kbps'),
      'wlan_limit_down_enabled?': type('boolean').describe(
        'if downlink limiting for whole wlan is enabled',
      ),
      'wlan_limit_up?': type('number.integer').describe('kbps'),
      'wlan_limit_up_enabled?': type('boolean').describe(
        'if uplink limiting for whole wlan is enabled',
      ),
      'wxtag_ids?': type('string.uuid[] | null').describe('list of wxtag_ids'),
      'wxtunnel_id?': type('string | null').describe(
        'when `interface`=`wxtunnel`, id of the WXLAN Tunnel',
      ),
      'wxtunnel_remote_id?': type('string | null').describe(
        'when `interface`=`wxtunnel`, remote tunnel identifier',
      ),
    }),
  )
  .output(WlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWlansDerived = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/wlans/derived',
    tags: ['Sites Wlans'],
    summary: 'getSiteWlanDerived',
    description: 'Get Wlans Derived',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'resolve?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(WlanSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWlansWlanId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/wlans/{wlan_id}',
    tags: ['Sites Wlans'],
    summary: 'getSiteWlan',
    description: 'Get Site WLAN',
  })
  .input(type({ site_id: type('string.uuid'), wlan_id: type('string.uuid') }))
  .output(WlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdWlansWlanId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/wlans/{wlan_id}',
    tags: ['Sites Wlans'],
    summary: 'updateSiteWlan',
    description: 'Update Site WLAN',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      wlan_id: type('string.uuid'),
      'acct_interim_interval?': type('number.integer >= 0 & number.integer <= 65535').describe(
        'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
      ),
      'acct_servers?': type(AcctServerSchema)
        .array()
        .describe(
          'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
        ),
      'airwatch?': WlanAirwatchSchema,
      'allow_ipv6_ndp?': type('boolean').describe(
        'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
      ),
      'allow_mdns?': type('boolean').describe(
        'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
      ),
      'allow_ssdp?': type('boolean').describe(
        'only applicable when `limit_bcast`==`tru`e, which allows SSDP',
      ),
      'ap_ids?': type('string.uuid[] | null').describe('list of device ids'),
      'app_limit?': type({
        'apps?': type({}).describe(
          'map from app key to bandwidth in kbps. app key defined in Get Application List',
        ),
        'enabled?': 'boolean',
        'wxtag_ids?': type({}).describe(
          'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps',
        ),
      }).describe('bandwidth limiting for apps (applies to up/down)'),
      'app_qos?': WlanAppQosSchema,
      'apply_to?': type("'site' | 'wxtags' | 'aps' | null"),
      'arp_filter?': type('boolean').describe('whether to enable smart arp filter'),
      'auth?': WlanAuthSchema,
      'auth_server_selection?': type("'ordered' | 'unordered' | null").describe(
        'When ordered, AP will prefer and go back to the first server if possible',
      ),
      'auth_servers?': type(AuthServerSchema)
        .array()
        .describe(
          'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
        ),
      'auth_servers_nas_id?': type('string | null').describe(
        'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
      ),
      'auth_servers_nas_ip?': type('string | null').describe('optional, NAS-IP-ADDRESS to use'),
      'auth_servers_retries?': type('number.integer').describe('radius auth session retries'),
      'auth_servers_timeout?': type('number.integer').describe('radius auth session timeout'),
      'band?': type('string').describe(
        '`band` is deprecated and kept for backward compability. Use bands instead',
      ),
      'band_steer?': type('boolean').describe(
        'whether to enable band_steering, this works only when band==both',
      ),
      'band_steer_force_band5?': type('boolean').describe(
        'force dual-band capable client to connect to 5G',
      ),
      'bands?': type("'24' | '5' | '6'")
        .array()
        .describe('list of radios that the wlan should apply to'),
      'block_blacklist_clients?': type('boolean').describe(
        'whether to block the clients in the blacklist (up to first 256 macs)',
      ),
      'bonjour?': WlanBonjourSchema,
      'cisco_cwa?': WlanCiscoCwaSchema,
      'client_limit_down?': type('number.integer').describe('kbps'),
      'client_limit_down_enabled?': type('boolean').describe(
        'if downlink limiting per-client is enabled',
      ),
      'client_limit_up?': type('number.integer').describe('kbps'),
      'client_limit_up_enabled?': type('boolean').describe(
        'if uplink limiting per-client is enabled',
      ),
      'coa_servers?': type(type(CoaServerSchema).array())
        .or('null')
        .describe('list of COA (change of authorization) servers, optional'),
      'created_time?': type('number'),
      'disable_11ax?': type('boolean').describe('some old WLAN drivers may not be compatible'),
      'disable_ht_vht_rates?': type('boolean').describe('to disable ht or vht rates'),
      'disable_uapsd?': type('boolean').describe('whether to disable U-APSD'),
      'disable_v1_roam_notify?': type('boolean').describe(
        'disable sending v2 roam notification messages',
      ),
      'disable_v2_roam_notify?': type('boolean').describe(
        'disable sending v2 roam notification messages',
      ),
      'disable_wmm?': type('boolean').describe('whether to disable WMM'),
      'dns_server_rewrite?': type(
        type({
          'enabled?': 'boolean',
          'radius_groups?': type({}).describe(
            'map between radius_group and the desired DNS server (IPv4 only)',
          ),
        }),
      )
        .or('null')
        .describe(
          'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
        ),
      'dtim?': type('number.integer'),
      'dynamic_psk?': type(
        type({
          'default_psk?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
            .describe('default PSK to use if cloud WLC is not available, 8-63 characters'),
          'default_vlan_id?': 'number.integer | null',
          'enabled?': 'boolean',
          'source?': "'radius' | 'cloud_psks'",
          'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null').array(),
        }),
      )
        .or('null')
        .describe(
          'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
        ),
      'dynamic_vlan?': type(
        type({
          'default_vlan_id?': type('number.integer >= 1 & number.integer <= 4094 | null').describe(
            'vlan_id to use when there’s no match from RADIUS',
          ),
          'enabled?': type('boolean').describe('whether to enable dynamic vlan'),
          'local_vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
            .array()
            .describe('vlan_ids to be locally bridged'),
          'type?': type("'standard' | 'airespace-interface-name' | null").describe(
            'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
          ),
          'vlans?': type({ '[string]': 'string' }).describe(
            'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
          ),
        }),
      )
        .or('null')
        .describe('for 802.1x'),
      'enable_local_keycaching?': type('boolean').describe('enable AP-AP keycaching via multicast'),
      'enable_wireless_bridging?': type('boolean').describe(
        'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
      ),
      'enabled?': type('boolean').describe('if this wlan is enabled'),
      'for_site?': type('boolean'),
      'hide_ssid?': type('boolean').describe('whether to hide SSID in beacon'),
      'hostname_ie?': type('boolean').describe(
        'include hostname inside IE in AP beacons / probe responses',
      ),
      'hotspot20?': WlanHotspot20Schema,
      'id?': type('string.uuid'),
      'interface?': type(
        "'all' | 'eth0' | 'eth1' | 'eth2' | 'eth3' | 'wxtunnel' | 'mxtunnel' | 'site_mxedge'",
      ).describe('where this WLAN will be connected to'),
      'isolation?': type('boolean').describe('whether to allow clients to talk to each other'),
      'l2_isolation?': type('boolean').describe(
        'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
      ),
      'legacy_overds?': type('boolean').describe(
        'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
      ),
      'limit_bcast?': type('boolean').describe(
        'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
      ),
      'limit_probe_response?': type('boolean').describe(
        'limit probe response base on some heuristic rules',
      ),
      'max_idletime?': type('number.integer >= 60 & number.integer <= 86400').describe(
        'max idle time in seconds',
      ),
      'mist_nac?': type({
        'enabled?': type('boolean').describe(
          'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
        ),
      }),
      'modified_time?': type('number'),
      'msp_id?': type('string.uuid'),
      'mxtunnel?': type({}).describe(
        'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
      ),
      'mxtunnel_id?': type('string.uuid | null').describe(
        'when `interface`=`mxtunnel`, id of the Mist Tunnel',
      ),
      'mxtunnel_name?': type('string | null').describe(
        'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
      ),
      'no_static_dns?': type('boolean').describe(
        'whether to only allow client to use DNS that we’ve learned from DHCP response',
      ),
      'no_static_ip?': type('boolean').describe(
        'whether to only allow client that we’ve learned from DHCP exchange to talk',
      ),
      'org_id?': type('string.uuid'),
      'portal?': WlanPortalSchema,
      'portal_allowed_hostnames?': type('string[]').describe(
        'list of hostnames without http(s):// (matched by substring)',
      ),
      'portal_allowed_subnets?': type('string[]').describe('list of CIDRs'),
      'portal_api_secret?': type('string | null').describe(
        'api secret (auto-generated) that can be used to sign guest authorization requests',
      ),
      'portal_denied_hostnames?': type('string[]').describe(
        'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
      ),
      'portal_image?': type('string.url | null').describe('Url of portal background image'),
      'portal_sso_url?': type('string | null'),
      'portal_template_url?': type('string | null').describe(
        'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
      ),
      'qos?': type({
        'class?': "'background' | 'best_effort' | 'video' | 'voice'",
        'overwrite?': type('boolean').describe('whether to overwrite QoS'),
      }),
      'radsec?': RadsecSchema,
      'rateset?': type({ '5?': WlanDataratesSchema, '24?': WlanDataratesSchema }),
      'roam_mode?': type("'none' | 'NONE' | 'OKC' | '11r' | null"),
      'schedule?': type({
        'enabled?': 'boolean',
        'hours?': type({}).describe(
          'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
        ),
      }).describe('WLAN operating schedule, default is disabled'),
      'sle_excluded?': type('boolean').describe('whether to exclude this WLAN from SLE metrics'),
      ssid: type('string').describe('the name of the SSID'),
      'template_id?': type('string.uuid | null'),
      'thumbnail?': type('string.url | null').describe('Url of portal background image thumbnail'),
      'use_eapol_v1?': type('boolean').describe(
        'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
      ),
      'vlan_enabled?': type('boolean').describe('if vlan tagging is enabled'),
      'vlan_id?': type('number.integer >= 1 & number.integer <= 4094 | null'),
      'vlan_ids?': type('number.integer >= 1 & number.integer <= 4094 | null')
        .array()
        .describe('list of VLAN ids'),
      'vlan_pooling?': type('boolean').describe(
        'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
      ),
      'wlan_limit_down?': type('number.integer').describe('kbps'),
      'wlan_limit_down_enabled?': type('boolean').describe(
        'if downlink limiting for whole wlan is enabled',
      ),
      'wlan_limit_up?': type('number.integer').describe('kbps'),
      'wlan_limit_up_enabled?': type('boolean').describe(
        'if uplink limiting for whole wlan is enabled',
      ),
      'wxtag_ids?': type('string.uuid[] | null').describe('list of wxtag_ids'),
      'wxtunnel_id?': type('string | null').describe(
        'when `interface`=`wxtunnel`, id of the WXLAN Tunnel',
      ),
      'wxtunnel_remote_id?': type('string | null').describe(
        'when `interface`=`wxtunnel`, remote tunnel identifier',
      ),
    }),
  )
  .output(WlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdWlansWlanId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/wlans/{wlan_id}',
    tags: ['Sites Wlans'],
    summary: 'deleteSiteWlan',
    description: 'Delete Site WLAN',
  })
  .input(type({ site_id: type('string.uuid'), wlan_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdWlansWlanIdPortalImage = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/wlans/{wlan_id}/portal_image',
    tags: ['Sites Wlans'],
    summary: 'uploadSiteWlanPortalImage',
    description: 'Wlan Portal Image Upload',
  })
  .input(type({ site_id: type('string.uuid'), wlan_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdWlansWlanIdPortalTemplate = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/wlans/{wlan_id}/portal_template',
    tags: ['Sites Wlans'],
    summary: 'updateSiteWlanPortalTemplate',
    description: 'Update a Portal Template',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      wlan_id: type('string.uuid'),
      'accessCodeAlternateEmail?': type('string').describe(
        '“Please provide valid alternate email”',
      ),
      'alignment?': type('string').describe('defines alignment on portal. “left” is default.'),
      'authButtonAmazon?': type('string').describe('label for Amazon auth button'),
      'authButtonAzure?': type('string').describe('label for Azure auth button'),
      'authButtonEmail?': type('string').describe('label for Email auth button'),
      'authButtonFacebook?': type('string').describe('label for Facebook auth button'),
      'authButtonGoogle?': type('string').describe('label for Google auth button'),
      'authButtonMicrosoft?': type('string').describe('label for Microsoft auth button'),
      'authButtonPassphrase?': type('string').describe('label for passphrase auth button'),
      'authButtonSms?': type('string').describe('label for SMS auth button'),
      'authButtonSponsor?': type('string').describe('label for Sponsor auth button'),
      'authLabel?': type('string').describe('“Connect to WiFi with”'),
      'backLink?': type('string').describe('label of the link to go back to /logon'),
      'color?': type('string').describe('“#1074bc”'),
      'colorDark?': type('string').describe('“#0b5183”'),
      'colorLight?': type('string').describe('“#3589c6”'),
      'company?': type('boolean').describe('whether company field is required'),
      'companyError?': type('string').describe('error message when company not provided'),
      'companyLabel?': type('string').describe('label of company field'),
      'email?': type('boolean').describe('whether email field is required'),
      'emailAccessDomainError?': type('string').describe(
        'error message when a user has valid social login but doesn’t match specified email domains.',
      ),
      'emailCancel?': type('string').describe(
        'Label for cancel confirmation code submission using email auth',
      ),
      'emailCodeCancel?': type('string'),
      'emailCodeError?': type('string').describe('“Please provide valid alternate email”'),
      'emailCodeFieldLabel?': type('string').describe('“Confirmation Code”'),
      'emailCodeMessage?': type('string').describe(
        '“Enter the access number that was sent to your email address.”',
      ),
      'emailCodeSubmit?': type('string').describe('“Sign In'),
      'emailCodeTitle?': type('string').describe('“Access Code”'),
      'emailError?': type('string').describe('error message when email not provided'),
      'emailFieldLabel?': type('string').describe('“Enter your email address”'),
      'emailLabel?': type('string').describe('label of email field'),
      'emailMessage?': type('string').describe(
        '“We will email you an authentication code which you can use to connect to the WiFi network.”',
      ),
      'emailSubmit?': type('string').describe(
        'Label for confirmation code submit button using email auth',
      ),
      'emailTitle?': type('string').describe('“Sign in with Email”'),
      'field1?': type('boolean').describe('whether to ask field1'),
      'field1Error?': type('string').describe('error message when field1 not provided'),
      'field1Label?': type('string').describe('label of field1'),
      'field1Required?': type('boolean').describe('whether field1 is required field'),
      'field2?': type('boolean').describe('whether to ask field2'),
      'field2Error?': type('string').describe('error message when field2 not provided'),
      'field2Label?': type('string').describe('label of field2'),
      'field2Required?': type('boolean').describe('whether field2 is required field'),
      'field3?': type('boolean').describe('whether to ask field3'),
      'field3Error?': type('string').describe('error message when field3 not provided'),
      'field3Label?': type('string').describe('label of field3'),
      'field3Required?': type('boolean').describe('whether field3 is required field'),
      'field4?': type('boolean').describe('whether to ask field4'),
      'field4Error?': type('string').describe('error message when field4 not provided'),
      'field4Label?': type('string').describe('label of field4'),
      'field4Required?': type('boolean').describe('whether field4 is required field'),
      'message?': type('string').describe('“Please enjoy the complimentary Wifi”'),
      'name?': type('boolean').describe('whether name field is required'),
      'nameError?': type('string').describe('error message when name not provided'),
      'nameLabel?': type('string').describe('label of name field'),
      'optout?': type('boolean').describe(
        'whether to display “Do Not Store My Personal Information”',
      ),
      'optoutLabel?': type('string').describe('label for “Do Not Store My Personal Information”'),
      pageTitle: type('string').describe('“Welcome”'),
      'passphraseCancel?': type('string').describe('“Cancel”'),
      'passphraseError?': type('string').describe(
        'error message when invalid passphrase is provided',
      ),
      'passphraseLabel?': type('string').describe('Passphrase'),
      'passphraseMessage?': type('string').describe('“Login using passphrase”'),
      'passphraseSubmit?': type('string').describe('“Sign in”'),
      'passphraseTitle?': type('string').describe('Title for passphrase details page'),
      'poweredBy?': type('boolean').describe('whether to show “Powered by Mist”'),
      'requiredFieldLabel?': type('string').describe('label to denote required field'),
      'signInLabel?': type('string').describe('label of the button to /signin'),
      'smsCarrierDefault?': type('string').describe('“Please Select”'),
      'smsCarrierError?': type('string').describe('“Please select a mobile carrier”'),
      'smsCarrierFieldLabel?': type('string').describe('label for mobile carrier drop-down list'),
      'smsCodeCancel?': type('string').describe('Label for cancel confirmation code submission'),
      'smsCodeError?': type('string').describe('error message when confirmation code is invalid'),
      'smsCodeFieldLabel?': type('string').describe('“Confirmation Code”'),
      'smsCodeMessage?': type('string').describe('“Enter the confirmation code”'),
      'smsCodeSubmit?': type('string').describe('Label for confirmation code submit button'),
      'smsCodeTitle?': type('string').describe('“Access Code”'),
      'smsCountryFieldLabel?': type('string').describe('“Country Code”'),
      'smsCountryFormat?': type('string').describe('“+1”'),
      'smsHaveAccessCode?': type('string').describe(
        'Label for checkbox to specify that the user has access code',
      ),
      'smsMessageFormat?': type('string').describe(
        'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
      ),
      'smsNumberCancel?': type('string').describe(
        'label for canceling mobile details for SMS auth',
      ),
      'smsNumberError?': type('string').describe('“Invalid Mobile Number”'),
      'smsNumberFieldLabel?': type('string').describe('label for field to provide mobile number'),
      'smsNumberFormat?': type('string').describe('“2125551212 (digits only)”'),
      'smsNumberMessage?': type('string').describe(
        '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
      ),
      'smsNumberSubmit?': type('string').describe('label for submit button for code generation'),
      'smsNumberTitle?': type('string').describe('Title for phone number details'),
      'smsUsernameFormat?': type('string').describe('“username”'),
      'smsValidityDuration?': type('number.integer').describe(
        'how long confirmation code should be considered valid (in minutes)',
      ),
      'sponsorBackLink?': type('string').describe('“Go back and edit request form”'),
      'sponsorCancel?': type('string').describe('“Cancel”'),
      'sponsorEmail?': type('string').describe('label for Sponsor Email'),
      'sponsorEmailError?': type('string').describe('“Please provide valid sponsor email”'),
      'sponsorEmailTemplate?': type('string').describe(
        'html template to replace/override default sponsor email template\n\nSponsor Email Template supports following template variables: \n * `approve_url`: Renders URL to approve the request; optionally &minutes=N query param can be appended to change the Authorization period of the guest, where N is a valid integer denoting number of minutes a guest remains authorized\n * `deny_url`: Renders URL to reject the request\n * `guest_email`: Renders Email ID of the guest\n * `guest_name`: Renders Name of the guest\n * `field1`: Renders value of the Custom Field 1\n * `field2`: Renders value of the Custom Field 2\n * `sponsor_link_validity_duration`: Renders validity time of the request (i.e. Approve/Deny URL)\n * `auth_expire_minutes`: Renders Wlan-level configured Guest Authorization Expiration time period (in minutes), If not configured then default (1 day in minutes)\n',
      ),
      'sponsorInfoApproved?': type('string').describe('“Your request was approved by”'),
      'sponsorInfoDenied?': type('string').describe('“Your request was denied by”'),
      'sponsorInfoPending?': type('string').describe('“Your notification has been sent to”'),
      'sponsorName?': type('string').describe('label for Sponsor Name'),
      'sponsorNameError?': type('string').describe('“Please provide sponsor’s name”'),
      'sponsorNotePending?': type('string').describe('“Please wait for them to acknowledge.”'),
      'sponsorRequestAccess?': type('string').describe(
        '‘submit button label request Wifi Access and notify sponsor about guest request',
      ),
      'sponsorSelectEmail?': type('string').describe('“Select Sponsor”'),
      'sponsorStatusApproved?': type('string').describe(
        'text to display if sponsor approves request',
      ),
      'sponsorStatusDenied?': type('string').describe(
        'text to display when sponsor denies request',
      ),
      'sponsorStatusPending?': type('string').describe(
        'text to display if request is still pending',
      ),
      'sponsorSubmit?': type('string').describe(
        'submit button label to notify sponsor about guest request',
      ),
      'sponsorsError?': type('string').describe('“Please select a sponsor”'),
      'sponsorsInfoApproved?': type('string').describe('“Your request was approved”'),
      'sponsorsInfoDenied?': type('string').describe('“Your request was denied”'),
      'sponsorsInfoPending?': type('string').describe(
        '“Your notification has been sent to the sponsors”',
      ),
      'tos?': type('boolean'),
      'tosAcceptLabel?': type('string').describe('prefix of the label of the link to go to /tos'),
      'tosError?': type('string').describe('error message when tos not accepted'),
      'tosLink?': type('string').describe('label of the link to go to /tos'),
      'tosText?': type('string').describe('text of the Terms of Service'),
    }),
  )
  .output(PortalTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWxrules = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/wxrules',
    tags: ['Sites WxRules'],
    summary: 'getSiteWxRules',
    description: 'Get Site WxLan Rules',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(WxlanRuleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdWxrules = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/wxrules',
    tags: ['Sites WxRules'],
    summary: 'createSiteWxRule',
    description: 'Create Site WxLan Rule',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'action?': type("'allow' | 'block'").describe('type of action, allow / block'),
      'blocked_apps?': type('string[]').describe(
        'blocked apps (always blocking, ignoring action), the key of Get Application List',
      ),
      'created_time?': type('number'),
      'dst_allow_wxtags?': type('string[]').describe(
        'tag list to indicate these tags are allowed access',
      ),
      'dst_deny_wxtags?': type('string[]').describe(
        'tag list to indicate these tags are blocked access',
      ),
      'enabled?': type('boolean'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      order: type('number').describe(
        'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
      ),
      'org_id?': type('string.uuid'),
      src_wxtags: type('string[]').describe('tag list to determine if this rule would match'),
    }),
  )
  .output(WxlanRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWxrulesDerived = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/wxrules/derived',
    tags: ['Sites WxRules'],
    summary: 'getSiteWxRulesDerived',
    description: 'Get Site WxLan Rule Derived',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(WxlanRuleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWxrulesWxrulesId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/wxrules/{wxrules_id}',
    tags: ['Sites WxRules'],
    summary: 'getSiteWxRule',
    description: 'Get Site WxLan Rule Details',
  })
  .input(type({ site_id: type('string.uuid'), wxrules_id: type('string.uuid') }))
  .output(WxlanRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdWxrulesWxrulesId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/wxrules/{wxrules_id}',
    tags: ['Sites WxRules'],
    summary: 'updateSiteWxRule',
    description: 'Update Site WxLan Rule',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      wxrules_id: type('string.uuid'),
      'action?': type("'allow' | 'block'").describe('type of action, allow / block'),
      'blocked_apps?': type('string[]').describe(
        'blocked apps (always blocking, ignoring action), the key of Get Application List',
      ),
      'created_time?': type('number'),
      'dst_allow_wxtags?': type('string[]').describe(
        'tag list to indicate these tags are allowed access',
      ),
      'dst_deny_wxtags?': type('string[]').describe(
        'tag list to indicate these tags are blocked access',
      ),
      'enabled?': type('boolean'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'modified_time?': type('number'),
      order: type('number').describe(
        'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
      ),
      'org_id?': type('string.uuid'),
      src_wxtags: type('string[]').describe('tag list to determine if this rule would match'),
    }),
  )
  .output(WxlanRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdWxrulesWxrulesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/wxrules/{wxrules_id}',
    tags: ['Sites WxRules'],
    summary: 'deleteSiteWxRule',
    description: 'Delete Site WxLan Rule',
  })
  .input(type({ site_id: type('string.uuid'), wxrules_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWxtags = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/wxtags',
    tags: ['Sites WxTags'],
    summary: 'getSiteWxTags',
    description: 'Get Site WxTags',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(WxlanTagSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdWxtags = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/wxtags',
    tags: ['Sites WxTags'],
    summary: 'createSiteWxTag',
    description: 'Create Site WxTag',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'last_ips?': type('string[]'),
      'mac?': type('string | null'),
      'match?': type(
        "'ap_id' | 'app' | 'asset_mac' | 'client_mac' | 'hostname' | 'ip_range_subnet' | 'port' | 'radius_attr' | 'radius_group' | 'radius_username' | 'wlan_id' | 'psk_name' | 'psk_rule'",
      ).or('null'),
      'modified_time?': type('number'),
      name: type('string').describe('The name'),
      'op?': type("'in' | 'not_in'"),
      'org_id?': type('string.uuid'),
      'resource_mac?': type('string | null'),
      'services?': type('string[]'),
      'specs?': type(
        type({
          'port_range?': type('string').describe('matched dst port, "0" means any'),
          'protocol?': type('string').describe(
            'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
          ),
          'subnets?': type('string[]').describe('matched dst subnet'),
        }),
      ).array(),
      'subnet?': type('string'),
      type: type("'match' | 'client' | 'resource' | 'subnet' | 'spec'"),
      'values?': type('string[]').describe('list of values to match'),
    }),
  )
  .output(WxlanTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWxtagsApps = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/wxtags/apps',
    tags: ['Sites WxTags'],
    summary: 'getSiteApplicationList',
    description: 'Get Application List',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(
    type(type(type({ group: 'string', key: 'string', name: 'string' })).array())
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWxtagsWxtagId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/wxtags/{wxtag_id}',
    tags: ['Sites WxTags'],
    summary: 'getSiteWxTag',
    description: 'Get Site WxTag Details',
  })
  .input(type({ site_id: type('string.uuid'), wxtag_id: type('string.uuid') }))
  .output(WxlanTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdWxtagsWxtagId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/wxtags/{wxtag_id}',
    tags: ['Sites WxTags'],
    summary: 'updateSiteWxTag',
    description: 'Update Site WxTag',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      wxtag_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      'last_ips?': type('string[]'),
      'mac?': type('string | null'),
      'match?': type(
        "'ap_id' | 'app' | 'asset_mac' | 'client_mac' | 'hostname' | 'ip_range_subnet' | 'port' | 'radius_attr' | 'radius_group' | 'radius_username' | 'wlan_id' | 'psk_name' | 'psk_rule'",
      ).or('null'),
      'modified_time?': type('number'),
      name: type('string').describe('The name'),
      'op?': type("'in' | 'not_in'"),
      'org_id?': type('string.uuid'),
      'resource_mac?': type('string | null'),
      'services?': type('string[]'),
      'specs?': type(
        type({
          'port_range?': type('string').describe('matched dst port, "0" means any'),
          'protocol?': type('string').describe(
            'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
          ),
          'subnets?': type('string[]').describe('matched dst subnet'),
        }),
      ).array(),
      'subnet?': type('string'),
      type: type("'match' | 'client' | 'resource' | 'subnet' | 'spec'"),
      'values?': type('string[]').describe('list of values to match'),
    }),
  )
  .output(WxlanTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdWxtagsWxtagId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/wxtags/{wxtag_id}',
    tags: ['Sites WxTags'],
    summary: 'deleteSiteWxTag',
    description: 'Delete Site WxTag',
  })
  .input(type({ site_id: type('string.uuid'), wxtag_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWxtagsWxtagIdClients = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/wxtags/{wxtag_id}/clients',
    tags: ['Sites WxTags'],
    summary: 'getSiteCurrentMatchingClientsOfAWxTag',
    description: 'Get Current Matching Clients of a WXLAN Tag',
  })
  .input(type({ site_id: type('string.uuid'), wxtag_id: type('string.uuid') }))
  .output(
    type(type({ mac: 'string', since: 'number' }))
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWxtunnels = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/wxtunnels',
    tags: ['Sites WxTunnels'],
    summary: 'getSiteWxTunnels',
    description: 'Get Site WxLan Tunnels',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(type(WxlanTunnelSchema).array()).and(type('unknown[] >= 0')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdWxtunnels = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/wxtunnels',
    tags: ['Sites WxTunnels'],
    summary: 'createSiteWxTunnel',
    description: 'Create Site WxLan Tunnel',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'created_time?': type('number'),
      'dmvpn?': type({
        'enabled?': type('boolean').describe('whether DMVPN is enabled'),
        'holding_time?': type('number.integer').describe(
          'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
        ),
        'host_routes?': type('string[]').describe(
          'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
        ),
      }).describe('Dynamic Multipoint VPN configurations'),
      'for_mgmt?': type('boolean').describe(
        'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
      ),
      'for_site?': type('boolean'),
      'hello_interval?': type('number.integer >= 1 & number.integer <= 300').describe(
        'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
      ),
      'hello_retries?': type('number.integer >= 2 & number.integer <= 30'),
      'hostname?': type('string').describe(
        'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
      ),
      'id?': type('string.uuid'),
      'ipsec?': type({
        'enabled?': type('boolean').describe('whether ipsec is enabled, requires DMVPN be enabled'),
        psk: type('string').describe('ipsec pre-shared key'),
      }).describe('IPSec-related configurations; requires DMVPN be enabled'),
      'is_static?': type('boolean').describe(
        'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
      ),
      'modified_time?': type('number'),
      'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
        '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
      ),
      name: type('string').describe('The name of the tunnel'),
      'org_id?': type('string.uuid'),
      'peers?': type('string[]').describe('list of remote peers’ IP or hostname'),
      'router_id?': type('string').describe(
        'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
      ),
      'secret?': type('string').describe('secret, ‘’ if no auth is used'),
      'sessions?': type(
        type(
          type({
            'ap_as_session_id?': type('string').describe(
              'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
            ),
            'comment?': type('string').describe(
              'optional, user-specified string for display purpose',
            ),
            'enable_cookie?': 'boolean',
            'ethertype?': "'ethernet' | 'vlan'",
            'local_session_id?': type(
              'number.integer >= 1 & number.integer <= 4294967295',
            ).describe('1-4294967295'),
            'pseudo_802.1ad_enabled?': type('boolean').describe(
              'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
            ),
            'remote_id?': type('string').describe(
              'remote-id of the session, has to be unique in the same tunnel',
            ),
            'remote_session_id?': type(
              'number.integer >= 1 & number.integer <= 4294967295',
            ).describe('1-4294967295'),
            'use_ap_as_session_ids?': type('boolean').describe(
              'whether to use AP (last 4 bytes of MAC currently) as session ids',
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(
          'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
        ),
      'udp_port?': type('number.integer').describe('udp port if `use_udp`==`true`'),
      'use_udp?': type('boolean').describe(
        'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
      ),
    }),
  )
  .output(WxlanTunnelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdWxtunnelsWxtunnelId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/wxtunnels/{wxtunnel_id}',
    tags: ['Sites WxTunnels'],
    summary: 'getSiteWxTunnel',
    description: 'Get Site WxLan tunnel Details',
  })
  .input(type({ site_id: type('string.uuid'), wxtunnel_id: type('string.uuid') }))
  .output(WxlanTunnelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdWxtunnelsWxtunnelId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/wxtunnels/{wxtunnel_id}',
    tags: ['Sites WxTunnels'],
    summary: 'updateSiteWxTunnel',
    description: 'Update Site WxLan Tunnel',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      wxtunnel_id: type('string.uuid'),
      'created_time?': type('number'),
      'dmvpn?': type({
        'enabled?': type('boolean').describe('whether DMVPN is enabled'),
        'holding_time?': type('number.integer').describe(
          'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
        ),
        'host_routes?': type('string[]').describe(
          'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
        ),
      }).describe('Dynamic Multipoint VPN configurations'),
      'for_mgmt?': type('boolean').describe(
        'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
      ),
      'for_site?': type('boolean'),
      'hello_interval?': type('number.integer >= 1 & number.integer <= 300').describe(
        'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
      ),
      'hello_retries?': type('number.integer >= 2 & number.integer <= 30'),
      'hostname?': type('string').describe(
        'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
      ),
      'id?': type('string.uuid'),
      'ipsec?': type({
        'enabled?': type('boolean').describe('whether ipsec is enabled, requires DMVPN be enabled'),
        psk: type('string').describe('ipsec pre-shared key'),
      }).describe('IPSec-related configurations; requires DMVPN be enabled'),
      'is_static?': type('boolean').describe(
        'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
      ),
      'modified_time?': type('number'),
      'mtu?': type('number.integer >= 0 & number.integer <= 1500').describe(
        '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU',
      ),
      name: type('string').describe('The name of the tunnel'),
      'org_id?': type('string.uuid'),
      'peers?': type('string[]').describe('list of remote peers’ IP or hostname'),
      'router_id?': type('string').describe(
        'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
      ),
      'secret?': type('string').describe('secret, ‘’ if no auth is used'),
      'sessions?': type(
        type(
          type({
            'ap_as_session_id?': type('string').describe(
              'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
            ),
            'comment?': type('string').describe(
              'optional, user-specified string for display purpose',
            ),
            'enable_cookie?': 'boolean',
            'ethertype?': "'ethernet' | 'vlan'",
            'local_session_id?': type(
              'number.integer >= 1 & number.integer <= 4294967295',
            ).describe('1-4294967295'),
            'pseudo_802.1ad_enabled?': type('boolean').describe(
              'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
            ),
            'remote_id?': type('string').describe(
              'remote-id of the session, has to be unique in the same tunnel',
            ),
            'remote_session_id?': type(
              'number.integer >= 1 & number.integer <= 4294967295',
            ).describe('1-4294967295'),
            'use_ap_as_session_ids?': type('boolean').describe(
              'whether to use AP (last 4 bytes of MAC currently) as session ids',
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(
          'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
        ),
      'udp_port?': type('number.integer').describe('udp port if `use_udp`==`true`'),
      'use_udp?': type('boolean').describe(
        'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
      ),
    }),
  )
  .output(WxlanTunnelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdWxtunnelsWxtunnelId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/wxtunnels/{wxtunnel_id}',
    tags: ['Sites WxTunnels'],
    summary: 'deleteSiteWxTunnel',
    description: 'Delete Site WxLan Tunnel',
  })
  .input(type({ site_id: type('string.uuid'), wxtunnel_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdZones = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/zones',
    tags: ['Sites Zones'],
    summary: 'getSiteZones',
    description: 'Get Site Zones',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(type(ZoneSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SitesSiteIdZones = os
  .route({
    method: 'POST',
    path: '/api/v1/sites/{site_id}/zones',
    tags: ['Sites Zones'],
    summary: 'createSiteZone',
    description: 'Create Site Zone ',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      map_id: type('string.uuid').describe('map where this zone is defined'),
      'modified_time?': type('number'),
      name: type('string').describe('The name of the zone'),
      'org_id?': type('string.uuid'),
      vertices: type(
        type({
          x: type('number').describe('x in pixel'),
          y: type('number').describe('y in pixel'),
        }),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(
          'vertices used to define an area. It’s assumed that the last point connects to the first point and forms an closed area',
        ),
    }),
  )
  .output(ZoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdZonesZoneId = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/zones/{zone_id}',
    tags: ['Sites Zones'],
    summary: 'getSiteZone',
    description: 'Get Site Zone Details',
  })
  .input(type({ site_id: type('string.uuid'), zone_id: type('string.uuid') }))
  .output(ZoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SitesSiteIdZonesZoneId = os
  .route({
    method: 'PUT',
    path: '/api/v1/sites/{site_id}/zones/{zone_id}',
    tags: ['Sites Zones'],
    summary: 'updateSiteZone',
    description: 'Update Site Zone',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      zone_id: type('string.uuid'),
      'created_time?': type('number'),
      'for_site?': type('boolean'),
      'id?': type('string.uuid'),
      map_id: type('string.uuid').describe('map where this zone is defined'),
      'modified_time?': type('number'),
      name: type('string').describe('The name of the zone'),
      'org_id?': type('string.uuid'),
      vertices: type(
        type({
          x: type('number').describe('x in pixel'),
          y: type('number').describe('y in pixel'),
        }),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(
          'vertices used to define an area. It’s assumed that the last point connects to the first point and forms an closed area',
        ),
    }),
  )
  .output(ZoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SitesSiteIdZonesZoneId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/sites/{site_id}/zones/{zone_id}',
    tags: ['Sites Zones'],
    summary: 'deleteSiteZone',
    description: 'Delete Site Zone',
  })
  .input(type({ site_id: type('string.uuid'), zone_id: type('string.uuid') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdZoneTypeCount = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/{zone_type}/count',
    tags: ['Sites Zones'],
    summary: 'countSiteZoneSessions',
    description: 'Count Site Zone Sessions',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      zone_type: type("'zones' | 'rssizones'"),
      'distinct?': type("'user_type' | 'user' | 'scope_id' | 'scope'"),
      'user_type?': type("'client' | 'sdkclient' | 'asset'"),
      'user?': type('string'),
      'scope_id?': type('string'),
      'scope?': type("'site' | 'map' | 'zone' | 'rssizone'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number.integer',
      results: type(type({ count: 'number.integer', scope_id: 'string.uuid' }))
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number.integer',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SitesSiteIdZoneTypeVisitsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/{zone_type}/visits/search',
    tags: ['Sites Zones'],
    summary: 'searchSiteZoneSessions',
    description: 'Search Zone Sessions',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      zone_type: type("'zones' | 'rssizones'"),
      'user_type?': type("'client' | 'sdkclient' | 'asset'"),
      'user?': type('string'),
      'scope_id?': type('string'),
      'scope?': type("'site' | 'map' | 'zone' | 'rssizone'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'end?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'duration?': type('string'),
    }),
  )
  .output(
    type({
      end: 'number',
      limit: 'number.integer',
      next: 'string',
      results: type(
        type(
          type({ enter: 'number.integer', scope: 'string', timestamp: 'number', user: 'string' }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      start: 'number',
      total: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UtilsTestTelstra = os
  .route({
    method: 'GET',
    path: '/api/v1/utils/test_telstra',
    tags: ['Sites Wlans'],
    summary: 'testSiteWlanTelstraSetup',
    description:
      'Allows validation of Telstra sms gateway credentials.\n\nIn case of success, a text message confirming successful setup should be received. In case of error, telstra error message are returned.',
  })
  .input(
    type({
      telstra_client_id: type('string').describe('Telstra client id'),
      telstra_client_secret: type('string').describe('Telstra client secret'),
      to: type('string').describe('Phone number of the recipient of SMS with country code'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UtilsTestTwilio = os
  .route({
    method: 'POST',
    path: '/api/v1/utils/test_twilio',
    tags: ['Sites Wlans'],
    summary: 'testSiteWlanTwilioSetup',
    description:
      'Allows validation of twilio setup\nIn case of success, a text message confirming successful setup should be received. In case of error, twilio error code and message are returned.',
  })
  .input(
    type({
      from: type('string').describe('One of the numbers you have in your Twilio account'),
      to: type('string').describe('Phone number of the recipient of SMS'),
      twilio_auth_token: type('string').describe('Auth Token associated with twilio account'),
      twilio_sid: type('string').describe('Twilio Account SID'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
