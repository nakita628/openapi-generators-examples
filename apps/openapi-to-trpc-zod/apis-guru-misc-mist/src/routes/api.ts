import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  CaptureSchema,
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
  ModelArrayStringSchema,
  ModelMlSchema,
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1ConstAlarmDefs: t.procedure
    .output(
      z
        .array(
          z.object({
            display: z.string().meta({ description: 'Description of the alarm type' }),
            fields: z
              .array(z.string())
              .meta({
                description:
                  'List of fields available in an alarm details payload (in REST APIs & Webhooks); e.g. `aps`, `switches`, `gateways`, `hostnames`, `ssids`, `bssids`',
              }),
            group: z.string().meta({ description: 'Group to which the alarm belongs' }),
            key: z.string().meta({ description: 'Key name of an alarm type' }),
            marvis_suggestion_category: z
              .string()
              .meta({ description: 'Marvis defined category to which the alarm belongs' })
              .exactOptional(),
            severity: z.string().meta({ description: 'Severity of the alarm' }),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstApChannels: t.procedure
    .input(
      z.object({
        country_code: z
          .string()
          .regex(/^[a-zA-Z]{2}$/)
          .meta({ examples: ['US'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        band24_channels: z
          .record(z.string(), z.array(z.int()))
          .meta({ description: 'The property key is the channel width' }),
        band24_enabled: z.boolean(),
        band5_channels: z
          .record(z.string(), z.array(z.int()))
          .meta({ description: 'The property key is the channel width' }),
        band5_enabled: z.boolean(),
        code: z.int(),
        dfs_ok: z.boolean(),
        key: z.string(),
        name: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstApLedStatus: t.procedure
    .output(
      z
        .array(
          z.object({
            code: z.string(),
            description: z.string(),
            key: z.string(),
            name: z.string(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstApplications: t.procedure
    .output(
      z.array(
        z.object({
          app_id: z.boolean().exactOptional(),
          app_image_url: z.string().exactOptional(),
          app_probe: z.boolean().exactOptional(),
          group: z.string().exactOptional(),
          key: z.string().exactOptional(),
          name: z.string().exactOptional(),
          signature_based: z.boolean().exactOptional(),
          ssr_app_id: z.boolean().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstCallEvents: t.procedure
    .output(
      z.array(
        z.object({
          description: z.string().exactOptional(),
          display: z.string().exactOptional(),
          example: z
            .object({
              app: z.string().exactOptional(),
              meeting_id: z.string().exactOptional(),
              org_id: z.string().exactOptional(),
              site_id: z.string().exactOptional(),
              timestamp: z.int().exactOptional(),
              type: z.string().exactOptional(),
              wcid: z.string().exactOptional(),
            })
            .exactOptional(),
          key: z.string().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstClientEvents: t.procedure
    .output(
      z
        .array(z.object({ display: z.string(), key: z.string() }))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstCountries: t.procedure
    .output(
      z
        .array(
          z.object({
            alpha2: z.string(),
            certified: z.boolean(),
            name: z.string(),
            numeric: z.number(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstDefaultGatewayConfig: t.procedure
    .input(z.object({ model: z.string().exactOptional(), ha: z.string().exactOptional() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstDeviceEvents: t.procedure
    .output(
      z
        .array(
          z.object({
            description: z.string().min(1).exactOptional(),
            display: z.string().min(1).exactOptional(),
            example: z.object({}).exactOptional(),
            key: z.string().min(1),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstDeviceModels: t.procedure
    .output(
      z.array(
        z.union([
          ConstDeviceApSchema,
          ConstDeviceSwitchSchema,
          ConstDeviceGatewaySchema,
          ConstDeviceUnknownSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstInsightMetrics: t.procedure
    .output(
      z
        .record(
          z.string(),
          z.object({
            description: z.string().exactOptional(),
            example: z
              .array(
                z.union([
                  z.object({}).nullable(),
                  z.int().nullable(),
                  z.number().nullable(),
                  z.string().nullable(),
                ]),
              )
              .exactOptional(),
            intervals: z
              .record(
                z.string(),
                z.object({
                  interval: z.number().exactOptional(),
                  max_age: z.number().exactOptional(),
                }),
              )
              .exactOptional(),
            report_intervals: z
              .record(z.string(), z.object({ interval: z.number().exactOptional() }))
              .exactOptional(),
            report_scopes: z.array(z.string()).exactOptional(),
            scopes: z.array(z.string()).exactOptional(),
            type: z.string().exactOptional(),
            unit: z.string().exactOptional(),
          }),
        )
        .meta({ description: 'The property key is the metric name' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstLanguages: t.procedure
    .output(
      z
        .array(z.object({ display: z.string(), display_native: z.string(), key: z.string() }))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstMxedgeEvents: t.procedure
    .output(
      z.array(
        z.object({
          description: z.string().exactOptional(),
          display: z.string().exactOptional(),
          example: z.object({}).exactOptional(),
          key: z.string().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstMxedgeModels: t.procedure
    .output(
      z.array(
        z.object({
          custom_ports: z.boolean().exactOptional(),
          display: z.string().exactOptional(),
          model: z.string().exactOptional(),
          ports: z
            .object({
              '0': z
                .object({ display: z.string().exactOptional(), speed: z.int().exactOptional() })
                .exactOptional(),
              '1': z
                .object({ display: z.string().exactOptional(), speed: z.int().exactOptional() })
                .exactOptional(),
              '2': z
                .object({ display: z.string().exactOptional(), speed: z.int().exactOptional() })
                .exactOptional(),
              '3': z
                .object({ display: z.string().exactOptional(), speed: z.int().exactOptional() })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstSystemEvents: t.procedure
    .output(
      z
        .array(z.object({ display: z.string(), group: z.string(), key: z.string() }))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConstTrafficTypes: t.procedure
    .output(
      z
        .array(
          z.object({
            dscp: z.number(),
            failover_policy: z.string().min(1),
            name: z.string().min(1),
            traffic_class: z.string().min(1),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'Get Traffic Types Constants' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdAlarmtemplates: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(z.object({ id: z.uuid(), name: z.string() }))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdDeviceprofiles: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(z.object({ id: z.uuid(), name: z.string() }))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdDevices: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(
          z.object({
            connected: z.boolean(),
            height: z.number().exactOptional(),
            map_id: z.uuid().exactOptional(),
            orientation: z.number().exactOptional(),
            x: z.number().exactOptional(),
            y: z.number().exactOptional(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InstallerOrgsOrgIdDevices: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: ModelArrayStringSchema,
      }),
    )
    .output(
      z.object({
        added: z.array(z.string()),
        duplicated: z.array(z.string()),
        error: z.array(z.string()),
        inventory_added: z
          .array(
            z.object({
              mac: z.string(),
              magic: z.string(),
              model: z.string(),
              serial: z.string(),
              type: z.string(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        inventory_duplicated: z
          .array(
            z.object({
              mac: z.string(),
              magic: z.string(),
              model: z.string(),
              serial: z.string(),
              type: z.string(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1InstallerOrgsOrgIdDevicesDeviceMac: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
        deviceprofile_name: z.string().exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        height: z.number().exactOptional(),
        map_id: z.uuid().exactOptional(),
        name: z.string(),
        orientation: z.number().exactOptional(),
        replacing_mac: z
          .string()
          .meta({ description: 'Onlif this is to replace an existing device' })
          .exactOptional(),
        role: z
          .string()
          .meta({ description: 'optional role for switch / gateway' })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        site_name: z.string().exactOptional(),
        x: z.number().exactOptional(),
        y: z.number().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1InstallerOrgsOrgIdDevicesDeviceMac: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InstallerOrgsOrgIdDevicesDeviceMacLocate: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InstallerOrgsOrgIdDevicesDeviceMacUnlocate: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InstallerOrgsOrgIdDevicesDeviceMacImageName: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        image_name: z.string(),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1InstallerOrgsOrgIdDevicesDeviceMacImageName: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        image_name: z.string(),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdRftemplates: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(z.object({ id: z.uuid(), name: z.string() }))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdSecpolicies: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(z.object({ id: z.uuid(), name: z.string() }))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdSitegroups: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(z.object({ id: z.uuid(), name: z.string() }))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdSites: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(
          z.object({
            address: z.string(),
            country_code: z.string(),
            id: z.uuid(),
            latlng: z.object({ lat: z.number(), lng: z.number() }),
            name: z.string(),
            timezone: z.string(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1InstallerOrgsOrgIdSitesSiteName: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
        '': z.uuid().meta({ description: 'Site Template ID' }).exactOptional(),
        address: z
          .string()
          .meta({
            description: 'full address of the site',
            examples: ['1601 S. Deanza Blvd., Cupertino, CA, 95014'],
          })
          .exactOptional(),
        alarmtemplate_id: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
            examples: ['684dfc5c-fe77-2290-eb1d-ef3d677fe168'],
          })
          .exactOptional(),
        aptemplate_id: z
          .string()
          .meta({
            description: 'AP Template ID, used by APs',
            examples: ['16bdf952-ade2-4491-80b0-85ce506c760b'],
          })
          .exactOptional(),
        country_code: z
          .string()
          .meta({
            description: 'country code for the site (for AP config generation), in two-character',
            examples: ['US'],
          })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        gatewaytemplate_id: z
          .uuid()
          .nullable()
          .meta({
            description: 'Gateway Template ID, used by gateways',
            examples: ['6f9b2e75-9b2f-b5ae-81e3-e14c76f1a90f'],
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        latlng: z
          .object({
            lat: z
              .number()
              .meta({ description: 'latitude', examples: [37.295833] })
              .exactOptional(),
            lng: z
              .number()
              .meta({ description: 'longitude', examples: [-122.032946] })
              .exactOptional(),
          })
          .meta({ description: 'site location' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ examples: ['Mist Office'] }),
        networktemplate_id: z
          .uuid()
          .nullable()
          .meta({
            description: 'Network Template ID, this takes precedence over Site Settings',
            examples: ['12ae9bd2-e0ab-107b-72e8-a7a005565ec2'],
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({ description: 'optional, any notes about the site' })
          .exactOptional(),
        rftemplate_id: z
          .uuid()
          .nullable()
          .meta({
            description: 'RF Template ID, this takes precedence over Site Settings',
            examples: ['bb8a9017-1e36-5d6c-6f2b-551abe8a76a2'],
          })
          .exactOptional(),
        secpolicy_id: z
          .uuid()
          .nullable()
          .meta({ description: 'SecPolicy ID', examples: ['3bcd0beb-5d0a-4cbd-92c1-14aea91e98ef'] })
          .exactOptional(),
        sitegroup_ids: z
          .array(z.uuid())
          .meta({ description: 'sitegroups this site belongs to' })
          .exactOptional(),
        timezone: z
          .string()
          .meta({ description: 'Timezone the site is at', examples: ['America/Los_Angeles'] })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerOrgsOrgIdSitesSiteNameMaps: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
      }),
    )
    .output(z.array(MapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InstallerOrgsOrgIdSitesSiteNameMapsImport: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
      }),
    )
    .output(
      z.object({
        aps: z
          .array(
            z.object({
              action: z.enum([
                'placed',
                'assigned-placed',
                'named-placed',
                'assigned-named-placed',
                'ignored',
              ]),
              floorplan_id: z.uuid(),
              height: z.number().exactOptional(),
              mac: z.string(),
              map_id: z.uuid(),
              orientation: z.number(),
              reason: z.string().exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        floorplans: z
          .array(
            z.object({
              action: z.string(),
              id: z.uuid(),
              map_id: z.uuid(),
              name: z.string(),
              reason: z.string().exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        site_id: z.uuid(),
        summary: z.object({
          num_ap_assigned: z.int(),
          num_inv_assigned: z.int(),
          num_map_assigned: z.int(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        flags: z
          .object({})
          .meta({ description: 'name/val pair objects for location engine to use' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        height: z
          .number()
          .meta({ description: 'when type=image, height of the image map' })
          .exactOptional(),
        height_m: z.number().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        latlng_br: z
          .object({ lat: z.string().exactOptional(), lng: z.string().exactOptional() })
          .meta({
            description: 'when type=google, latitude / longitude of the bottom-right corner',
          })
          .exactOptional(),
        latlng_tl: z
          .object({ lat: z.string().exactOptional(), lng: z.string().exactOptional() })
          .meta({ description: 'when type=google, latitude / longitude of the top-left corner' })
          .exactOptional(),
        locked: z
          .boolean()
          .default(false)
          .meta({ description: 'whether this map is considered locked down' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name of the map' }).exactOptional(),
        occupancy_limit: z.int().exactOptional(),
        orientation: z
          .number()
          .default(0)
          .meta({ description: 'orientation of the map, 0 means up is north, 90 means up is west' })
          .exactOptional(),
        origin_x: z
          .number()
          .meta({ description: 'the user-annotated x origin, pixels' })
          .exactOptional(),
        origin_y: z
          .number()
          .meta({ description: 'the user-annotated y origin, pixels' })
          .exactOptional(),
        ppm: z.number().meta({ description: 'when type=image, pixels per meter' }).exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        sitesurvey_path: z
          .array(
            z.object({
              coordinate: z.string().exactOptional(),
              id: z.uuid().exactOptional(),
              name: z.string().exactOptional(),
              nodes: z.array(MapNodeSchema).min(0).exactOptional(),
            }),
          )
          .min(0)
          .meta({ description: 'sitesurvey_path' })
          .exactOptional(),
        thumbnail_url: z
          .string()
          .meta({
            description: 'when type=image, the url for the thumbnail image / preview',
            readOnly: true,
          })
          .exactOptional(),
        type: z.enum(['image', 'google']).default('image').exactOptional(),
        url: z
          .string()
          .meta({ description: 'when type=image, the url', readOnly: true })
          .exactOptional(),
        use_auto_orientation: z
          .boolean()
          .default(false)
          .meta({ description: 'whether this map uses autooreintation values or ignores them' })
          .exactOptional(),
        use_auto_placement: z
          .boolean()
          .default(false)
          .meta({ description: 'whether this map uses autoplacement values or ignores them' })
          .exactOptional(),
        view: z
          .enum(['roadmap', 'satellite', 'hybrid', 'terrain'])
          .nullable()
          .meta({ description: 'when type=google' })
          .exactOptional(),
        wall_path: z
          .object({
            coordinate: z.string().exactOptional(),
            name: z.string().exactOptional(),
            nodes: z.array(MapNodeSchema).min(0).exactOptional(),
          })
          .meta({ description: 'a JSON blob for wall definition (same format as wayfinding_path)' })
          .exactOptional(),
        wayfinding: z
          .object({
            micello: z
              .object({
                account_key: z.string().exactOptional(),
                default_level_id: z.int().exactOptional(),
                map_id: z.uuid().exactOptional(),
              })
              .exactOptional(),
            snap_to_path: z.boolean().exactOptional(),
          })
          .meta({ description: 'properties related to wayfinding' })
          .exactOptional(),
        wayfinding_path: z
          .object({
            coordinate: z.string().exactOptional(),
            nodes: z.array(MapNodeSchema).min(0).exactOptional(),
          })
          .meta({ description: 'a JSON blob for wayfinding (using Dijkstra’s algorithm)' })
          .exactOptional(),
        width: z
          .number()
          .meta({ description: 'when type=image, width of the image map' })
          .exactOptional(),
        width_m: z.number().exactOptional(),
      }),
    )
    .output(MapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        flags: z
          .object({})
          .meta({ description: 'name/val pair objects for location engine to use' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        height: z
          .number()
          .meta({ description: 'when type=image, height of the image map' })
          .exactOptional(),
        height_m: z.number().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        latlng_br: z
          .object({ lat: z.string().exactOptional(), lng: z.string().exactOptional() })
          .meta({
            description: 'when type=google, latitude / longitude of the bottom-right corner',
          })
          .exactOptional(),
        latlng_tl: z
          .object({ lat: z.string().exactOptional(), lng: z.string().exactOptional() })
          .meta({ description: 'when type=google, latitude / longitude of the top-left corner' })
          .exactOptional(),
        locked: z
          .boolean()
          .default(false)
          .meta({ description: 'whether this map is considered locked down' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name of the map' }).exactOptional(),
        occupancy_limit: z.int().exactOptional(),
        orientation: z
          .number()
          .default(0)
          .meta({ description: 'orientation of the map, 0 means up is north, 90 means up is west' })
          .exactOptional(),
        origin_x: z
          .number()
          .meta({ description: 'the user-annotated x origin, pixels' })
          .exactOptional(),
        origin_y: z
          .number()
          .meta({ description: 'the user-annotated y origin, pixels' })
          .exactOptional(),
        ppm: z.number().meta({ description: 'when type=image, pixels per meter' }).exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        sitesurvey_path: z
          .array(
            z.object({
              coordinate: z.string().exactOptional(),
              id: z.uuid().exactOptional(),
              name: z.string().exactOptional(),
              nodes: z.array(MapNodeSchema).min(0).exactOptional(),
            }),
          )
          .min(0)
          .meta({ description: 'sitesurvey_path' })
          .exactOptional(),
        thumbnail_url: z
          .string()
          .meta({
            description: 'when type=image, the url for the thumbnail image / preview',
            readOnly: true,
          })
          .exactOptional(),
        type: z.enum(['image', 'google']).default('image').exactOptional(),
        url: z
          .string()
          .meta({ description: 'when type=image, the url', readOnly: true })
          .exactOptional(),
        use_auto_orientation: z
          .boolean()
          .default(false)
          .meta({ description: 'whether this map uses autooreintation values or ignores them' })
          .exactOptional(),
        use_auto_placement: z
          .boolean()
          .default(false)
          .meta({ description: 'whether this map uses autoplacement values or ignores them' })
          .exactOptional(),
        view: z
          .enum(['roadmap', 'satellite', 'hybrid', 'terrain'])
          .nullable()
          .meta({ description: 'when type=google' })
          .exactOptional(),
        wall_path: z
          .object({
            coordinate: z.string().exactOptional(),
            name: z.string().exactOptional(),
            nodes: z.array(MapNodeSchema).min(0).exactOptional(),
          })
          .meta({ description: 'a JSON blob for wall definition (same format as wayfinding_path)' })
          .exactOptional(),
        wayfinding: z
          .object({
            micello: z
              .object({
                account_key: z.string().exactOptional(),
                default_level_id: z.int().exactOptional(),
                map_id: z.uuid().exactOptional(),
              })
              .exactOptional(),
            snap_to_path: z.boolean().exactOptional(),
          })
          .meta({ description: 'properties related to wayfinding' })
          .exactOptional(),
        wayfinding_path: z
          .object({
            coordinate: z.string().exactOptional(),
            nodes: z.array(MapNodeSchema).min(0).exactOptional(),
          })
          .meta({ description: 'a JSON blob for wayfinding (using Dijkstra’s algorithm)' })
          .exactOptional(),
        width: z
          .number()
          .meta({ description: 'when type=image, width of the image map' })
          .exactOptional(),
        width_m: z.number().exactOptional(),
      }),
    )
    .output(MapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InstallerSitesSiteNameOptimize: t.procedure
    .input(z.object({ site_name: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InviteVerifyToken: t.procedure
    .input(z.object({ token: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Login: t.procedure
    .input(
      z.object({ email: z.string(), password: z.string(), two_factor: z.string().exactOptional() }),
    )
    .output(
      z.object({
        email: z.string().exactOptional(),
        two_factor_passed: z.boolean().exactOptional(),
        two_factor_required: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LoginLookup: t.procedure
    .input(ModelObjectEmailSchema)
    .output(z.object({ sso_url: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LoginOauthProvider: t.procedure
    .input(
      z.object({
        provider: z.string(),
        forward: z
          .string()
          .meta({ examples: ['http://manage.mist.com/oauth/callback.html'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ authorization_url: z.string(), client_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LoginOauthProvider: t.procedure
    .input(z.object({ provider: z.string(), code: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LoginOauthProvider: t.procedure
    .input(z.object({ provider: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LoginTwoFactor: t.procedure
    .input(z.object({ two_factor: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Logout: t.procedure
    .output(
      z.object({
        forward_url: z
          .string()
          .meta({ description: 'if configured in SSO as custom_logout_url' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MobileVerifySecret: t.procedure
    .input(z.object({ secret: z.string(), device_id: z.uuid() }))
    .output(z.object({ name: z.string(), org_id: z.uuid(), secret: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Msps: t.procedure
    .input(MspSchema)
    .output(MspSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspId: t.procedure
    .input(
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(MspSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspId: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        allow_mist: z.boolean().exactOptional(),
        created_time: z.int().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().exactOptional(),
        logo_url: z
          .string()
          .meta({ description: 'For advanced tier (uMSPs) only' })
          .exactOptional(),
        name: z.string().exactOptional(),
        tier: z.enum(['base', 'advanced']).default('base').exactOptional(),
        url: z.string().meta({ description: 'For advanced tier (uMSPs) only' }).exactOptional(),
      }),
    )
    .output(MspSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MspsMspId: t.procedure
    .input(
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdAdmins: t.procedure
    .input(
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(AdminSchema)
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdAdminsAdminId: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(AdminSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspIdAdminsAdminId: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        email: z.email(),
        enable_two_factor: z.boolean().meta({ readOnly: true }).exactOptional(),
        first_name: z
          .string()
          .meta({ description: 'for an invite, this is the original first name used' }),
        hours: z
          .int()
          .min(1)
          .max(168)
          .default(24)
          .meta({ description: 'how long the invite should be valid' })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'for an invite, this is the original last name used' }),
        oauth_google: z.boolean().meta({ readOnly: true }).exactOptional(),
        phone: z
          .string()
          .meta({ description: 'phone number (numbers only, including country code)' })
          .exactOptional(),
        phone2: z
          .string()
          .meta({ description: 'secondary phone number (numbers only, including country code)' })
          .exactOptional(),
        privileges: z
          .array(PrivilegesSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'list of privileges the admin has on the MSP / Orgs / OrgGroups',
            readOnly: true,
          })
          .exactOptional(),
        session_expiry: z.int().meta({ readOnly: true }).exactOptional(),
        tags: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
        two_factor_verified: z
          .boolean()
          .meta({ description: 'two factor status', readOnly: true })
          .exactOptional(),
        via_sso: z
          .string()
          .meta({
            description:
              'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MspsMspIdAdminsAdminId: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MspsMspIdClaim: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        code: z.string().min(1).meta({ description: 'activation code' }),
      }),
    )
    .output(
      z.object({
        inventory_added: z
          .array(
            z.object({
              mac: z.string(),
              magic: z.string(),
              model: z.string(),
              serial: z.string(),
              type: z.string(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        inventory_duplicated: z
          .array(
            z.object({
              mac: z.string(),
              magic: z.string(),
              model: z.string(),
              serial: z.string(),
              type: z.string(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        license_added: z
          .array(z.object({ end: z.int(), quantity: z.int(), start: z.int(), type: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        license_duplicated: z
          .array(z.object({ end: z.int(), quantity: z.int(), start: z.int(), type: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        license_error: z
          .array(z.object({ order: z.string(), reason: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdInsightsMetric: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
        sle: z.string().exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          end: z.number(),
          interval: z.number(),
          limit: z.number(),
          results: z
            .array(z.record(z.string(), z.any()))
            .refine((val) => new Set(val).size === val.length),
          start: z.number(),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdInventoryDeviceMac: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(
      z.object({
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        mac: z.string().meta({ readOnly: true }),
        model: z.string().meta({ readOnly: true }),
        org_id: z.uuid().meta({ readOnly: true }),
        serial: z.string().meta({ readOnly: true }),
        site_id: z.uuid().meta({ readOnly: true }),
        type: z.string().meta({ readOnly: true }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MspsMspIdInvites: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        email: z.email(),
        enable_two_factor: z.boolean().meta({ readOnly: true }).exactOptional(),
        first_name: z
          .string()
          .meta({ description: 'for an invite, this is the original first name used' }),
        hours: z
          .int()
          .min(1)
          .max(168)
          .default(24)
          .meta({ description: 'how long the invite should be valid' })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'for an invite, this is the original last name used' }),
        oauth_google: z.boolean().meta({ readOnly: true }).exactOptional(),
        phone: z
          .string()
          .meta({ description: 'phone number (numbers only, including country code)' })
          .exactOptional(),
        phone2: z
          .string()
          .meta({ description: 'secondary phone number (numbers only, including country code)' })
          .exactOptional(),
        privileges: z
          .array(PrivilegesSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'list of privileges the admin has on the MSP / Orgs / OrgGroups',
            readOnly: true,
          })
          .exactOptional(),
        session_expiry: z.int().meta({ readOnly: true }).exactOptional(),
        tags: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
        two_factor_verified: z
          .boolean()
          .meta({ description: 'two factor status', readOnly: true })
          .exactOptional(),
        via_sso: z
          .string()
          .meta({
            description:
              'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspIdInvitesInviteId: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        invite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        email: z.email(),
        enable_two_factor: z.boolean().meta({ readOnly: true }).exactOptional(),
        first_name: z
          .string()
          .meta({ description: 'for an invite, this is the original first name used' }),
        hours: z
          .int()
          .min(1)
          .max(168)
          .default(24)
          .meta({ description: 'how long the invite should be valid' })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'for an invite, this is the original last name used' }),
        oauth_google: z.boolean().meta({ readOnly: true }).exactOptional(),
        phone: z
          .string()
          .meta({ description: 'phone number (numbers only, including country code)' })
          .exactOptional(),
        phone2: z
          .string()
          .meta({ description: 'secondary phone number (numbers only, including country code)' })
          .exactOptional(),
        privileges: z
          .array(PrivilegesSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'list of privileges the admin has on the MSP / Orgs / OrgGroups',
            readOnly: true,
          })
          .exactOptional(),
        session_expiry: z.int().meta({ readOnly: true }).exactOptional(),
        tags: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
        two_factor_verified: z
          .boolean()
          .meta({ description: 'two factor status', readOnly: true })
          .exactOptional(),
        via_sso: z
          .string()
          .meta({
            description:
              'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MspsMspIdInvitesInviteId: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        invite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdLicenses: t.procedure
    .input(
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(LicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspIdLicenses: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        dst_org_id: z
          .string()
          .min(1)
          .meta({ description: 'required if `op`==`amend`, destination org id' })
          .exactOptional(),
        notes: z.string().meta({ description: 'required if `op`== `annotate`' }).exactOptional(),
        op: z.enum(['amend', 'unamend', 'delete', 'annotate']),
        quantity: z.number().meta({ description: 'required if `op`==`amend`' }).exactOptional(),
        subscription_id: z
          .string()
          .min(1)
          .meta({ description: 'required if `op`==`unamend` or `op`== `annotate`' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MspsMspIdLogo: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        logo_url: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MspsMspIdLogo: t.procedure
    .input(
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdLogs: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        org_id: z.string().exactOptional(),
        admin_name: z.string().exactOptional(),
        message: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(
            z.object({
              admin_id: z.uuid().nullable().meta({ description: 'admin id', readOnly: true }),
              admin_name: z
                .string()
                .nullable()
                .meta({
                  description: 'name of the admin that performs the action',
                  readOnly: true,
                }),
              after: z
                .object({})
                .meta({ description: 'field values after the change', readOnly: true })
                .exactOptional(),
              before: z
                .object({})
                .meta({ description: 'field values prior to the change', readOnly: true })
                .exactOptional(),
              for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
              id: z.uuid().meta({ readOnly: true }).exactOptional(),
              message: z.string().meta({ description: 'log message', readOnly: true }),
              org_id: z.uuid().meta({ description: 'org id', readOnly: true }),
              site_id: z.uuid().meta({ description: 'site id', readOnly: true }),
              timestamp: z.number().meta({ description: 'start time, in epoch', readOnly: true }),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdLogsCount: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum(['admin_id', 'admin_name', 'message', 'org_id'])
          .default('admin_name')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdOrggroups: t.procedure
    .input(
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(OrggroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MspsMspIdOrggroups: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        org_ids: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(OrggroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdOrggroupsOrggroupId: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        orggroup_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(OrggroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspIdOrggroupsOrggroupId: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        orggroup_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        org_ids: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(OrggroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MspsMspIdOrggroupsOrggroupId: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        orggroup_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdOrgs: t.procedure
    .input(
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(OrgSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspIdOrgs: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        op: z.enum(['assign', 'unassign']),
        org_ids: z.array(z.string()).meta({ description: 'list of org_id' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MspsMspIdOrgs: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarmtemplate_id: z.uuid().nullable().exactOptional(),
        allow_mist: z.boolean().default(true).exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        orggroup_ids: z.array(z.uuid()).default([]).exactOptional(),
        session_expiry: z.number().default(1440).exactOptional(),
      }),
    )
    .output(OrgSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdOrgsSearch: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        name: z.string().default('').exactOptional(),
        org_id: z.uuid().exactOptional(),
        sub_insufficient: z.boolean().exactOptional(),
        trial_enabled: z.boolean().exactOptional(),
        usage_types: z.array(z.string()).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.number().meta({ readOnly: true }),
        limit: z.int().meta({ readOnly: true }),
        next: z.string().exactOptional(),
        results: z
          .array(
            z.object({
              msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
              name: z.string().meta({ description: 'org name', readOnly: true }).exactOptional(),
              num_aps: z.int().meta({ readOnly: true }).exactOptional(),
              num_gateways: z.int().meta({ readOnly: true }).exactOptional(),
              num_sites: z.int().meta({ readOnly: true }).exactOptional(),
              num_switches: z.int().meta({ readOnly: true }).exactOptional(),
              num_unassigned_aps: z.int().meta({ readOnly: true }).exactOptional(),
              org_id: z.uuid().meta({ description: 'org id', readOnly: true }).exactOptional(),
              sub_ana_entitled: z.int().meta({ readOnly: true }).exactOptional(),
              sub_ana_required: z.int().meta({ readOnly: true }).exactOptional(),
              sub_ast_entitled: z.int().meta({ readOnly: true }).exactOptional(),
              sub_ast_required: z.int().meta({ readOnly: true }).exactOptional(),
              sub_eng_entitled: z.int().meta({ readOnly: true }).exactOptional(),
              sub_eng_required: z.int().meta({ readOnly: true }).exactOptional(),
              sub_ex12_required: z.int().meta({ readOnly: true }).exactOptional(),
              sub_insufficient: z
                .boolean()
                .meta({ description: 'if this org has sufficient subscription', readOnly: true })
                .exactOptional(),
              sub_man_entitled: z.int().meta({ readOnly: true }).exactOptional(),
              sub_man_required: z.int().meta({ readOnly: true }).exactOptional(),
              sub_me_entitled: z.int().meta({ readOnly: true }).exactOptional(),
              sub_vna_entitled: z.int().meta({ readOnly: true }).exactOptional(),
              sub_vna_required: z.int().meta({ readOnly: true }).exactOptional(),
              timestamp: z.number().meta({ readOnly: true }).exactOptional(),
              trial_enabled: z
                .boolean()
                .meta({ description: 'if this org is under trial period', readOnly: true })
                .exactOptional(),
              usage_types: z
                .array(z.string())
                .meta({ description: 'a list of types that enabled by usage', readOnly: true })
                .exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.number().meta({ readOnly: true }),
        total: z.int().meta({ readOnly: true }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdOrgsOrgId: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(OrgSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdSearch: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        type: z.literal('orgs'),
        q: z
          .string()
          .default('')
          .meta({ examples: ['search'] })
          .exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        limit: z.int(),
        next: z.string().exactOptional(),
        page: z.int(),
        results: z
          .array(z.object({ id: z.uuid(), text: z.string(), type: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdSsoroles: t.procedure
    .input(
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(SsoroleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MspsMspIdSsoroles: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        privileges: z
          .array(PrivilegesSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SsoroleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspIdSsorolesSsoroleId: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        privileges: z
          .array(PrivilegesSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SsoroleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MspsMspIdSsorolesSsoroleId: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdSsos: t.procedure
    .input(
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(SsoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MspsMspIdSsos: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        custom_logout_url: z
          .string()
          .meta({
            description:
              'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
          })
          .exactOptional(),
        default_role: z
          .string()
          .meta({
            description:
              'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
          })
          .exactOptional(),
        domain: z.string().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        idp_cert: z
          .string()
          .meta({
            description: 'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
          })
          .exactOptional(),
        idp_sign_algo: z
          .string()
          .meta({ description: 'if `idp_type`==`saml`. Signing algorithm for SAML Assertion' })
          .exactOptional(),
        idp_sso_url: z.string().meta({ description: 'IDP Single-Sign-On URL' }).exactOptional(),
        idp_type: z.enum(['saml', 'ldap', 'oauth']).default('saml').exactOptional(),
        ignore_unmatched_roles: z
          .boolean()
          .meta({
            description:
              'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
          })
          .exactOptional(),
        issuer: z
          .string()
          .meta({ description: 'if `idp_type`==`saml`. IDP issuer URL' })
          .exactOptional(),
        ldap_base_dn: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_bind_dn: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_bind_password: z
          .string()
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_certs: z
          .array(z.string())
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_client_cert: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_client_key: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_group_attr: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_group_dn: z.string().meta({ description: 'if `ldap_type`==`custom`' }).exactOptional(),
        ldap_group_filter: z
          .string()
          .meta({ description: 'if `ldap_type`==`custom`' })
          .exactOptional(),
        ldap_server_hosts: z
          .array(z.string())
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_type: z
          .enum(['ad', 'okta', 'custom'])
          .default('ad')
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_user_filter: z
          .string()
          .meta({
            description:
              '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name' }),
        nameid_format: z
          .enum(['email', 'unspecified'])
          .default('email')
          .meta({ description: 'if `idp_type`==`saml`' })
          .exactOptional(),
        oauth_cc_client_id: z
          .string()
          .meta({
            description: 'if `oauth_type`==`okta`, Client Credentials',
            examples: ['e60da615-7def-4c5a-8196-43675f45e174'],
          })
          .exactOptional(),
        oauth_cc_client_secret: z
          .string()
          .meta({
            description:
              'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
            examples: ['akL8Q~5kWFMVFYl4TFZ3fi~7cMdyDONi6cj01cpH'],
          })
          .exactOptional(),
        oauth_discovery_url: z
          .string()
          .meta({ description: 'if `idp_type`==`oauth`' })
          .exactOptional(),
        oauth_ropc_client_id: z
          .string()
          .meta({
            description: 'ropc = Resource Owner Password Credentials',
            examples: ['9ce04c97-b5b1-4ec8-af17-f5ed42d2daf7'],
          })
          .exactOptional(),
        oauth_ropc_secret: z
          .string()
          .meta({
            description: 'oauth_ropc_client_secret can be empty if oauth_type is azure',
            examples: ['blM9R~6kWFMVFYl4TFZ3fi~8cMdyDONi6cj01dqI'],
          })
          .exactOptional(),
        oauth_tenant_id: z
          .string()
          .meta({
            description: 'if `oauth_type`==`okta`, oauth_tenant_id',
            examples: ['dev-88336535'],
          })
          .exactOptional(),
        oauth_type: z.enum(['azure', 'okta']).default('azure').exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        role_attr_extraction: z
          .string()
          .meta({
            description:
              'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
          })
          .exactOptional(),
        role_attr_from: z
          .string()
          .default('role')
          .meta({ description: ' name of the attribute in SAML Assertion to extract role from' })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(SsoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MspsMspIdSsosSsoId: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        custom_logout_url: z
          .string()
          .meta({
            description:
              'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
          })
          .exactOptional(),
        default_role: z
          .string()
          .meta({
            description:
              'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
          })
          .exactOptional(),
        domain: z.string().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        idp_cert: z
          .string()
          .meta({
            description: 'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
          })
          .exactOptional(),
        idp_sign_algo: z
          .string()
          .meta({ description: 'if `idp_type`==`saml`. Signing algorithm for SAML Assertion' })
          .exactOptional(),
        idp_sso_url: z.string().meta({ description: 'IDP Single-Sign-On URL' }).exactOptional(),
        idp_type: z.enum(['saml', 'ldap', 'oauth']).default('saml').exactOptional(),
        ignore_unmatched_roles: z
          .boolean()
          .meta({
            description:
              'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
          })
          .exactOptional(),
        issuer: z
          .string()
          .meta({ description: 'if `idp_type`==`saml`. IDP issuer URL' })
          .exactOptional(),
        ldap_base_dn: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_bind_dn: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_bind_password: z
          .string()
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_certs: z
          .array(z.string())
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_client_cert: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_client_key: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_group_attr: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_group_dn: z.string().meta({ description: 'if `ldap_type`==`custom`' }).exactOptional(),
        ldap_group_filter: z
          .string()
          .meta({ description: 'if `ldap_type`==`custom`' })
          .exactOptional(),
        ldap_server_hosts: z
          .array(z.string())
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_type: z
          .enum(['ad', 'okta', 'custom'])
          .default('ad')
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_user_filter: z
          .string()
          .meta({
            description:
              '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name' }),
        nameid_format: z
          .enum(['email', 'unspecified'])
          .default('email')
          .meta({ description: 'if `idp_type`==`saml`' })
          .exactOptional(),
        oauth_cc_client_id: z
          .string()
          .meta({
            description: 'if `oauth_type`==`okta`, Client Credentials',
            examples: ['e60da615-7def-4c5a-8196-43675f45e174'],
          })
          .exactOptional(),
        oauth_cc_client_secret: z
          .string()
          .meta({
            description:
              'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
            examples: ['akL8Q~5kWFMVFYl4TFZ3fi~7cMdyDONi6cj01cpH'],
          })
          .exactOptional(),
        oauth_discovery_url: z
          .string()
          .meta({ description: 'if `idp_type`==`oauth`' })
          .exactOptional(),
        oauth_ropc_client_id: z
          .string()
          .meta({
            description: 'ropc = Resource Owner Password Credentials',
            examples: ['9ce04c97-b5b1-4ec8-af17-f5ed42d2daf7'],
          })
          .exactOptional(),
        oauth_ropc_secret: z
          .string()
          .meta({
            description: 'oauth_ropc_client_secret can be empty if oauth_type is azure',
            examples: ['blM9R~6kWFMVFYl4TFZ3fi~8cMdyDONi6cj01dqI'],
          })
          .exactOptional(),
        oauth_tenant_id: z
          .string()
          .meta({
            description: 'if `oauth_type`==`okta`, oauth_tenant_id',
            examples: ['dev-88336535'],
          })
          .exactOptional(),
        oauth_type: z.enum(['azure', 'okta']).default('azure').exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        role_attr_extraction: z
          .string()
          .meta({
            description:
              'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
          })
          .exactOptional(),
        role_attr_from: z
          .string()
          .default('role')
          .meta({ description: ' name of the attribute in SAML Assertion to extract role from' })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(SsoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MspsMspIdSsosSsoId: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdSsosSsoIdFailures: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({ detail: z.string(), saml_assertion_xml: z.string(), timestamp: z.number() }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdSsosSsoIdMetadata: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(
      z.object({
        acs_url: z
          .string()
          .meta({ examples: ['https://api.mist.com/api/v1/saml/llDfa13f/login'], readOnly: true }),
        entity_id: z
          .string()
          .meta({ examples: ['https://api.mist.com/api/v1/saml/llDfa13f/login'], readOnly: true }),
        logout_url: z
          .string()
          .meta({ examples: ['https://api.mist.com/api/v1/saml/llDfa13f/logout'], readOnly: true }),
        metadata_xml: z
          .string()
          .meta({
            examples: [
              '<?xml version="1.0" encoding="UTF-8"?><md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://api.mist.com/api/v1/saml/llDfa13f/login" validUntil="2027-10-12T21:59:01Z" xmlns:ds="http://www.w3.org/2000/09/xmldsig#"><md:SPSSODescriptor AuthnRequestsSigned="false" WantAssertionsSigned="true" protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol"><md:NameIDFormat>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified</md:NameIDFormat><md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/llDfa13f/login" index="0" isDefault="true"/></md:SPSSODescriptor></md:EntityDescriptor>',
            ],
            readOnly: true,
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdSsosSsoIdMetadataXml: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.file().meta({ description: 'File' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdStatsLicenses: t.procedure
    .input(
      z.object({ msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(LicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdStatsOrgs: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
      }),
    )
    .output(z.array(StatsOrgSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdTickets: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(z.array(TicketSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MspsMspIdTicketsCount: t.procedure
    .input(
      z.object({
        msp_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.enum(['status', 'type', 'org_id']).default('status').exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Orgs: t.procedure
    .input(OrgSchema)
    .output(OrgSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgId: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(OrgInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarmtemplate_id: z.uuid().nullable().exactOptional(),
        allow_mist: z.boolean().default(true).exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        msp_id: z.uuid().nullable().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        orggroup_ids: z.array(z.uuid()).default([]).exactOptional(),
        session_expiry: z.number().default(1440).exactOptional(),
      }),
    )
    .output(OrgSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgId: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgId128routersRegisterCmd: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z.object({
        conductor_cmd: z.string().exactOptional(),
        registration_code: z.string().exactOptional(),
        router_shell_cmd: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAdmins: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(AdminSchema)
        .min(0)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdAdminsAdminId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        email: z.email(),
        enable_two_factor: z.boolean().meta({ readOnly: true }).exactOptional(),
        first_name: z
          .string()
          .meta({ description: 'for an invite, this is the original first name used' }),
        hours: z
          .int()
          .min(1)
          .max(168)
          .default(24)
          .meta({ description: 'how long the invite should be valid' })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'for an invite, this is the original last name used' }),
        oauth_google: z.boolean().meta({ readOnly: true }).exactOptional(),
        phone: z
          .string()
          .meta({ description: 'phone number (numbers only, including country code)' })
          .exactOptional(),
        phone2: z
          .string()
          .meta({ description: 'secondary phone number (numbers only, including country code)' })
          .exactOptional(),
        privileges: z
          .array(PrivilegesSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'list of privileges the admin has on the MSP / Orgs / OrgGroups',
            readOnly: true,
          })
          .exactOptional(),
        session_expiry: z.int().meta({ readOnly: true }).exactOptional(),
        tags: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
        two_factor_verified: z
          .boolean()
          .meta({ description: 'two factor status', readOnly: true })
          .exactOptional(),
        via_sso: z
          .string()
          .meta({
            description:
              'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdAdminsAdminId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAlarmsAck: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarm_ids: z.array(z.uuid()),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAlarmsAckAll: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAlarmsCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAlarmsSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(AlarmSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAlarmsUnack: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarm_ids: z.array(z.uuid()),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAlarmsUnackAll: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAlarmsAlarmIdAck: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarm_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAlarmtemplates: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(AlarmtemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAlarmtemplates: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        delivery: DeliverySchema,
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Some string to name the alarm template' })
          .exactOptional(),
        rules: z
          .record(
            z.string(),
            z.object({
              delivery: DeliverySchema.exactOptional(),
              enabled: z.boolean().exactOptional(),
            }),
          )
          .meta({
            description:
              'Alarm Rules object to configure the individual alarm keys/types. Property key is the alarm name.',
          }),
      }),
    )
    .output(AlarmtemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAlarmtemplatesSuppress: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        applies: z
          .object({
            org_id: z
              .uuid()
              .min(1)
              .meta({
                description:
                  'UUID of the current org (if provided, the alarms will be suppressed at org level)',
              }),
            site_ids: z
              .array(z.uuid())
              .meta({
                description:
                  'List of UUID of the sites within the org (if provided, the alarms will be suppressed for all the mentioned sites under the org)',
              }),
            sitegroup_ids: z
              .array(z.uuid())
              .meta({
                description:
                  'List of UUID of the site groups within the org (if provided, the alarms will be suppressed for all the sites under those site groups)',
              }),
          })
          .meta({
            description:
              'Object defines the scope (within the org e.g. whole org, and/or some site-groups, and/or some sites) for which the alarm service has to be suppressed for some `duration`',
          }),
        duration: z
          .number()
          .min(0)
          .max(86400)
          .default(60)
          .meta({ description: 'duration, in seconds' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarmtemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(AlarmtemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarmtemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        delivery: DeliverySchema,
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Some string to name the alarm template' })
          .exactOptional(),
        rules: z
          .record(
            z.string(),
            z.object({
              delivery: DeliverySchema.exactOptional(),
              enabled: z.boolean().exactOptional(),
            }),
          )
          .meta({
            description:
              'Alarm Rules object to configure the individual alarm keys/types. Property key is the alarm name.',
          }),
      }),
    )
    .output(AlarmtemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarmtemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdApitokens: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(ApitokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdApitokens: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        name: z.string().min(1),
        privileges: z
          .array(
            z.object({
              role: z.enum(['admin', 'write', 'read']),
              scope: z.enum(['site', 'org', 'sitegroup']),
              site_id: z.uuid().meta({ description: 'if `scope`==`site`' }),
              sitegroup_id: z
                .uuid()
                .meta({ description: 'if `scope`==`sitegroup`' })
                .exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'list of privileges the token has on the orgs/sites' }),
      }),
    )
    .output(ApitokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdApitokensApitokenId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        apitoken_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(ApitokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdApitokensApitokenId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        apitoken_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_by: z
          .string()
          .nullable()
          .meta({
            description:
              'for Org token only. email of the token creator / null if creator is deleted',
          })
          .exactOptional(),
        created_time: z.int().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        key: z.string().meta({ readOnly: true }).exactOptional(),
        last_used: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name of the token' }).exactOptional(),
        privileges: z
          .array(PrivilegesSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'list of privileges the token has on the orgs/sites' })
          .exactOptional(),
      }),
    )
    .output(ApitokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdApitokensApitokenId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        apitoken_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAptemplates: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(AptemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAptemplates: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ap_matching: z.object({
          enabled: z.boolean().exactOptional(),
          rules: z
            .array(
              z.object({
                match_model: z.string().min(1).exactOptional(),
                name: z.string().min(1).exactOptional(),
                port_config: z
                  .record(z.string(), ApPortConfigSchema)
                  .meta({
                    description: 'The property key is the interface(s) name (e.g. "eth1,eth2")',
                  })
                  .exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        wifi: z
          .object({
            cisco_enabled: z.boolean().exactOptional(),
            disable_11k: z.boolean().default(false).exactOptional(),
            disable_radios_when_power_constrained: z.boolean().exactOptional(),
            enable_arp_spoof: z.boolean().exactOptional(),
            enable_shared_radio_scanning: z.boolean().default(false).exactOptional(),
            enabled: z.boolean().default(true).exactOptional(),
            locate_connected: z.boolean().default(false).exactOptional(),
            locate_unconnected: z.boolean().default(false).exactOptional(),
            mesh_allow_dfs: z.boolean().default(false).exactOptional(),
            mesh_enable_crm: z.boolean().exactOptional(),
            mesh_enabled: z.boolean().exactOptional(),
            proxy_arp: z.boolean().default(false).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(AptemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAptemplatesAptemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        aptemplate_id: z.uuid(),
      }),
    )
    .output(AptemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdAptemplatesAptemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        aptemplate_id: z.uuid(),
        ap_matching: z.object({
          enabled: z.boolean().exactOptional(),
          rules: z
            .array(
              z.object({
                match_model: z.string().min(1).exactOptional(),
                name: z.string().min(1).exactOptional(),
                port_config: z
                  .record(z.string(), ApPortConfigSchema)
                  .meta({
                    description: 'The property key is the interface(s) name (e.g. "eth1,eth2")',
                  })
                  .exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        wifi: z
          .object({
            cisco_enabled: z.boolean().exactOptional(),
            disable_11k: z.boolean().default(false).exactOptional(),
            disable_radios_when_power_constrained: z.boolean().exactOptional(),
            enable_arp_spoof: z.boolean().exactOptional(),
            enable_shared_radio_scanning: z.boolean().default(false).exactOptional(),
            enabled: z.boolean().default(true).exactOptional(),
            locate_connected: z.boolean().default(false).exactOptional(),
            locate_unconnected: z.boolean().default(false).exactOptional(),
            mesh_allow_dfs: z.boolean().default(false).exactOptional(),
            mesh_enable_crm: z.boolean().exactOptional(),
            mesh_enabled: z.boolean().exactOptional(),
            proxy_arp: z.boolean().default(false).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(AptemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdAptemplatesAptemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        aptemplate_id: z.uuid(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAssetfilters: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(AssetFilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAssetfilters: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ap_mac: z.string().exactOptional(),
        beam: z.int().exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        disasbled: z
          .boolean()
          .meta({ description: 'whether the asset filter is disabled' })
          .exactOptional(),
        eddystone_uid_namespace: z
          .string()
          .meta({
            description: 'eddystone uid namespace used to filter assets',
            examples: ['2818e3868dec25629ede'],
          })
          .exactOptional(),
        eddystone_url: z
          .string()
          .meta({
            description: 'eddystone url used to filter assets',
            examples: ['https://www.abc.com'],
          })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        ibeacon_major: z
          .int()
          .meta({ description: 'ibeacon major value used to filter assets', examples: [13] })
          .exactOptional(),
        ibeacon_uuid: z
          .uuid()
          .meta({
            description: 'ibeacon uuid used to filter assets',
            examples: ['f3f17139-704a-f03a-2786-0400279e37c3'],
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mfg_company_id: z
          .int()
          .meta({
            description: 'ble manufacturing-specific company-id used to filter assets',
            examples: [935],
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ examples: ['Visitor Tags'] }),
        rssi: z.int().exactOptional(),
        service_uuid: z
          .uuid()
          .meta({
            description: 'ble service data uuid used to filter assets',
            examples: ['0000fe6a-0000-1000-8000-0030459b3cfb'],
          })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(AssetFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAssetfiltersAssetfilterId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(AssetFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdAssetfiltersAssetfilterId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ap_mac: z.string().exactOptional(),
        beam: z.int().exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        disasbled: z
          .boolean()
          .meta({ description: 'whether the asset filter is disabled' })
          .exactOptional(),
        eddystone_uid_namespace: z
          .string()
          .meta({
            description: 'eddystone uid namespace used to filter assets',
            examples: ['2818e3868dec25629ede'],
          })
          .exactOptional(),
        eddystone_url: z
          .string()
          .meta({
            description: 'eddystone url used to filter assets',
            examples: ['https://www.abc.com'],
          })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        ibeacon_major: z
          .int()
          .meta({ description: 'ibeacon major value used to filter assets', examples: [13] })
          .exactOptional(),
        ibeacon_uuid: z
          .uuid()
          .meta({
            description: 'ibeacon uuid used to filter assets',
            examples: ['f3f17139-704a-f03a-2786-0400279e37c3'],
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mfg_company_id: z
          .int()
          .meta({
            description: 'ble manufacturing-specific company-id used to filter assets',
            examples: [935],
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ examples: ['Visitor Tags'] }),
        rssi: z.int().exactOptional(),
        service_uuid: z
          .uuid()
          .meta({
            description: 'ble service data uuid used to filter assets',
            examples: ['0000fe6a-0000-1000-8000-0030459b3cfb'],
          })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(AssetFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdAssetfiltersAssetfilterId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAssets: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAssets: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mac: z.string().meta({ description: 'bluetooth MAC' }),
        map_id: z.uuid().exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name / label of the device' }),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        tag_id: z.uuid().exactOptional(),
      }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdAssetsImport: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: z
          .array(z.object({ mac: z.string().min(1), name: z.string().min(1) }))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: '' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdAssetsAssetId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdAssetsAssetId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mac: z.string().meta({ description: 'bluetooth MAC' }),
        map_id: z.uuid().exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name / label of the device' }),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        tag_id: z.uuid().exactOptional(),
      }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdAssetsAssetId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdCallEventsCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.enum(['type', 'app']).exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdCallEventsSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        type: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        app: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        results: z.array(EventCallSchema).exactOptional(),
        start: z.int().exactOptional(),
        total: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdCert: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({ cert: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdCertRegenerate: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({ cert: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdClaim: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        code: z.string().meta({ description: 'activation code' }),
        type: z
          .enum(['all', 'license', 'inventory'])
          .default('all')
          .meta({ description: 'what to claim' }),
      }),
    )
    .output(
      z.object({
        inventory_added: z
          .array(
            z.object({
              mac: z.string(),
              magic: z.string(),
              model: z.string(),
              serial: z.string(),
              type: z.string(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        inventory_duplicated: z
          .array(
            z.object({
              mac: z.string(),
              magic: z.string(),
              model: z.string(),
              serial: z.string(),
              type: z.string(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        license_added: z
          .array(z.object({ end: z.int(), quantity: z.int(), start: z.int(), type: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        license_duplicated: z
          .array(z.object({ end: z.int(), quantity: z.int(), start: z.int(), type: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        license_error: z
          .array(z.object({ order: z.string(), reason: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdClientsCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum(['mac', 'hostname', 'device', 'os', 'model', 'ap', 'vlan', 'ssid', 'ip'])
          .default('device')
          .exactOptional(),
        mac: z.string().exactOptional(),
        hostname: z.string().exactOptional(),
        device: z.string().exactOptional(),
        os: z.string().exactOptional(),
        model: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdClientsEventsSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        type: z.string().exactOptional(),
        reason_code: z.int().exactOptional(),
        ssid: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        proto: z.enum(['b', 'g', 'n', 'ac', 'ax', 'a']).exactOptional(),
        band: z.enum(['24', '5']).exactOptional(),
        wlan_id: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(EventsClientSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdClientsSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_id: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        hostname: z.string().exactOptional(),
        device: z.string().exactOptional(),
        os: z.string().exactOptional(),
        model: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        psk_id: z
          .uuid()
          .meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] })
          .exactOptional(),
        psk_name: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        text: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(EventsClientSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdClientsSessionsCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum(['ssid', 'ap', 'ip', 'vlan', 'hostname', 'os', 'model', 'device'])
          .default('device'),
        ap: z.string().exactOptional(),
        band: z.enum(['24', '5']).exactOptional(),
        client_family: z.string().exactOptional(),
        client_manufacture: z.string().exactOptional(),
        client_model: z.string().exactOptional(),
        client_os: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        wlan_id: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdClientsSessionsSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ap: z.string().exactOptional(),
        band: z.enum(['24', '5']).exactOptional(),
        client_family: z.string().exactOptional(),
        client_manufacture: z.string().exactOptional(),
        client_model: z.string().exactOptional(),
        client_username: z.string().exactOptional(),
        client_os: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        wlan_id: z.string().exactOptional(),
        psk_id: z
          .uuid()
          .meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] })
          .exactOptional(),
        psk_name: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.number(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(
            z.object({
              ap: z.string().meta({ readOnly: true }),
              band: z.string().meta({ readOnly: true }),
              client_manufacture: z.string().nullable().meta({ readOnly: true }),
              connect: z.int().meta({ readOnly: true }),
              disconnect: z.int().meta({ readOnly: true }),
              duration: z.number().meta({ readOnly: true }),
              for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
              mac: z.string().meta({ readOnly: true }),
              org_id: z.uuid().meta({ readOnly: true }),
              site_id: z.uuid().meta({ readOnly: true }),
              ssid: z.string().meta({ readOnly: true }),
              tags: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
              timestamp: z.number().meta({ readOnly: true }),
              wlan_id: z.uuid().meta({ readOnly: true }),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.number(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdClone: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        name: z.string().exactOptional(),
      }),
    )
    .output(OrgSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdCrl: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.file().meta({ description: 'File' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdCrlTruncate: t.procedure
    .input(z.object({ org_id: z.string(), days: z.int().default(30).exactOptional() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDeviceprofiles: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(z.array(DeviceprofileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdDeviceprofiles: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        aeroscout: ApAeroscoutSchema.exactOptional(),
        ble_config: ApBleSchema.exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        disable_eth1: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable eth1 port' })
          .exactOptional(),
        disable_eth2: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable eth2 port' })
          .exactOptional(),
        disable_eth3: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable eth3 port' })
          .exactOptional(),
        disable_module: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable module port' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        height: z
          .number()
          .nullable()
          .meta({ description: 'Device Only. Height, in meters, optional' })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        iot_config: ApIotSchema.exactOptional(),
        ip_config: ApIpSchema.exactOptional(),
        led: ApLedSchema.exactOptional(),
        map_id: z
          .uuid()
          .nullable()
          .meta({ description: 'Device Only.. Map where the device belongs to' })
          .exactOptional(),
        mesh: ApMeshSchema.exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().nullable().exactOptional(),
        notes: z
          .string()
          .nullable()
          .meta({ description: 'Device Only. Any notes about this AP' })
          .exactOptional(),
        ntp_servers: z.array(z.string()).exactOptional(),
        orientation: z
          .number()
          .min(0)
          .max(359)
          .meta({
            description: 'Device Only. Orientation, 0-359, in degrees, up is 0, right is 90.',
          })
          .exactOptional(),
        orientation_overwrite: z
          .boolean()
          .meta({ description: 'whether the user overwrite the orientation' })
          .exactOptional(),
        poe_passthrough: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
          })
          .exactOptional(),
        port_config: z
          .record(z.string(), ApPortConfigSchema)
          .meta({ description: 'The property key is the interface(s) name (e.g. "eth1,eth2")' })
          .exactOptional(),
        pwr_config: z
          .object({
            base: z
              .number()
              .default(0)
              .meta({
                description:
                  'additional power to request during negotiating with PSE over PoE, in mW',
              })
              .exactOptional(),
          })
          .meta({ description: 'power related configs' })
          .exactOptional(),
        radio_config: ApRadioSchema.exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        switch_config: ApSwitchSchema.exactOptional(),
        type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
        usb_config: ApUsbSchema.exactOptional(),
        vars: z
          .object({})
          .meta({
            description:
              'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
          })
          .exactOptional(),
        x: z.number().nullable().meta({ description: 'Device Only. x in pixel' }).exactOptional(),
        y: z.number().nullable().meta({ description: 'Device Only. y in pixel' }).exactOptional(),
      }),
    )
    .output(DeviceprofileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDeviceprofilesDeviceprofileId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(DeviceprofileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdDeviceprofilesDeviceprofileId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        aeroscout: ApAeroscoutSchema.exactOptional(),
        ble_config: ApBleSchema.exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        disable_eth1: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable eth1 port' })
          .exactOptional(),
        disable_eth2: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable eth2 port' })
          .exactOptional(),
        disable_eth3: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable eth3 port' })
          .exactOptional(),
        disable_module: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable module port' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        height: z
          .number()
          .nullable()
          .meta({ description: 'Device Only. Height, in meters, optional' })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        iot_config: ApIotSchema.exactOptional(),
        ip_config: ApIpSchema.exactOptional(),
        led: ApLedSchema.exactOptional(),
        map_id: z
          .uuid()
          .nullable()
          .meta({ description: 'Device Only.. Map where the device belongs to' })
          .exactOptional(),
        mesh: ApMeshSchema.exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().nullable().exactOptional(),
        notes: z
          .string()
          .nullable()
          .meta({ description: 'Device Only. Any notes about this AP' })
          .exactOptional(),
        ntp_servers: z.array(z.string()).exactOptional(),
        orientation: z
          .number()
          .min(0)
          .max(359)
          .meta({
            description: 'Device Only. Orientation, 0-359, in degrees, up is 0, right is 90.',
          })
          .exactOptional(),
        orientation_overwrite: z
          .boolean()
          .meta({ description: 'whether the user overwrite the orientation' })
          .exactOptional(),
        poe_passthrough: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to enable power out through module port (for APH) or eth1 (for APL/BT11)',
          })
          .exactOptional(),
        port_config: z
          .record(z.string(), ApPortConfigSchema)
          .meta({ description: 'The property key is the interface(s) name (e.g. "eth1,eth2")' })
          .exactOptional(),
        pwr_config: z
          .object({
            base: z
              .number()
              .default(0)
              .meta({
                description:
                  'additional power to request during negotiating with PSE over PoE, in mW',
              })
              .exactOptional(),
          })
          .meta({ description: 'power related configs' })
          .exactOptional(),
        radio_config: ApRadioSchema.exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        switch_config: ApSwitchSchema.exactOptional(),
        type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
        usb_config: ApUsbSchema.exactOptional(),
        vars: z
          .object({})
          .meta({
            description:
              'a dictionary of name->value, the vars can then be used in Wlans. This can overwrite those from Site Vars',
          })
          .exactOptional(),
        x: z.number().nullable().meta({ description: 'Device Only. x in pixel' }).exactOptional(),
        y: z.number().nullable().meta({ description: 'Device Only. y in pixel' }).exactOptional(),
      }),
    )
    .output(DeviceprofileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdDeviceprofilesDeviceprofileId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdAssign: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        macs: z.array(z.string()),
      }),
    )
    .output(z.object({ success: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdUnassign: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        deviceprofile_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        macs: z.array(z.string()),
      }),
    )
    .output(z.object({ success: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevices: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z.object({
        results: z
          .array(z.object({ mac: z.string(), name: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum([
            'hostname',
            'site_id',
            'model',
            'mac',
            'version',
            'ip',
            'mxtunnel_status',
            'mxedge_id',
            'lldp_system_name',
            'lldp_system_desc',
            'lldp_port_id',
            'lldp_mgmt_addr',
          ])
          .default('model'),
        hostname: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        version: z.string().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        mxtunnel_status: z.enum(['up', 'down']).exactOptional(),
        mxedge_id: z.string().exactOptional(),
        lldp_system_name: z.string().exactOptional(),
        lldp_system_desc: z.string().exactOptional(),
        lldp_port_id: z.string().exactOptional(),
        lldp_mgmt_addr: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesEventsCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum(['org_id', 'site_id', 'ap', 'apfw', 'model', 'text', 'timestamp', 'type'])
          .default('model'),
        site_id: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        apfw: z.string().exactOptional(),
        model: z.string().exactOptional(),
        text: z.string().exactOptional(),
        timestamp: z.string().exactOptional(),
        type: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesEventsSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mac: z.string().exactOptional(),
        model: z.string().exactOptional(),
        text: z.string().exactOptional(),
        timestamp: z.string().exactOptional(),
        type: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(EventsDeviceApSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesLastConfigCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
        distinct: z.enum(['mac', 'version', 'name', 'site_id']).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesLastConfigSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
        mac: z.string().exactOptional(),
        name: z.string().exactOptional(),
        version: z.string().exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(
            z.object({
              channel_24: z.int(),
              channel_5: z.int(),
              radio_macs: z.array(z.string()).exactOptional(),
              radios: z
                .array(z.object({ band: z.string(), channel: z.int() }))
                .min(1)
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
              secpolicy_violated: z.boolean(),
              ssids: z.array(z.string()).exactOptional(),
              ssids_24: z.array(z.string()).exactOptional(),
              ssids_5: z.array(z.string()).exactOptional(),
              timestamp: z.number(),
              version: z.string(),
              wlans: z
                .array(
                  z.object({
                    auth: z.string(),
                    bands: z.array(z.string()).exactOptional(),
                    id: z.uuid(),
                    ssid: z.string(),
                    vlan_ids: z.array(z.string()).exactOptional(),
                  }),
                )
                .min(1)
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesRadioMacs: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(z.object({ mac: z.string().min(1), radio_macs: z.array(z.object({})) }))
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        hostname: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        version: z.string().exactOptional(),
        power_constrained: z.boolean().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        mxtunnel_status: z.enum(['up', 'down']).exactOptional(),
        mxedge_id: z.string().exactOptional(),
        lldp_system_name: z.string().exactOptional(),
        lldp_system_desc: z.string().exactOptional(),
        lldp_port_id: z.string().exactOptional(),
        lldp_mgmt_addr: z.string().exactOptional(),
        band_24_bandwith: z.int().exactOptional(),
        band_5_bandwith: z.int().exactOptional(),
        band_6_bandwith: z.int().exactOptional(),
        band_24_channel: z.int().exactOptional(),
        band_5_channel: z.int().exactOptional(),
        band_6_channel: z.int().exactOptional(),
        eth0_port_speed: z.int().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(z.union([DeviceSearchApSchema, DeviceSearchSwitchGatewaySchema]))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesUpgrade: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(
          z.object({
            id: z.uuid().min(1).meta({ description: 'unique id for the org upgrade' }),
            upgrades: z
              .array(
                z.object({
                  site_id: z.uuid().min(1).meta({ description: 'id of the site upgrade' }),
                  upgrade_id: z.uuid().min(1).meta({ description: 'site the upgrade belongs to' }),
                }),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length)
              .meta({ description: 'site upgrades part of this upgrade' }),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdDevicesUpgrade: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        canary_phases: z
          .array(z.int())
          .default([1, 10, 50, 100])
          .meta({
            description:
              'phases for canary deployment. Each phase represents percentage of AP’s that need to be upgraded. default is [1, 10, 50, 100]',
          })
          .exactOptional(),
        device_ids: z.array(z.string()).exactOptional(),
        enable_p2p: z
          .boolean()
          .meta({ description: 'whether to allow local AP-to-AP FW upgrade' })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              'true will force upgrade when requested version is same as running version',
          })
          .exactOptional(),
        max_failure_percentage: z
          .number()
          .min(0)
          .max(100)
          .default(5)
          .meta({
            description:
              'percentage of failures allowed across the entire upgrade(not applicable for `big_bang`)',
          })
          .exactOptional(),
        max_failures: z
          .array(z.int())
          .meta({
            description:
              'number of failures allowed within each phase(applicable for `canary` or `rrm`). Will be used if provided, else max_failure_percentage will be used',
          })
          .exactOptional(),
        models: z.array(z.string()).exactOptional(),
        p2p_cluster_size: z
          .int()
          .min(0)
          .default(10)
          .meta({ examples: [0] })
          .exactOptional(),
        p2p_parallelism: z
          .int()
          .meta({ description: 'number of parallel p2p download batches to creat' })
          .exactOptional(),
        reboot: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Reboot device immediately after upgrade is completed (Available on Junos OS devices)',
          })
          .exactOptional(),
        reboot_at: z
          .number()
          .meta({
            description: 'reboot start time in epoch seconds, default is `start_time`',
            examples: [1624399840],
          })
          .exactOptional(),
        rrm_first_batch_percentage: z
          .int()
          .meta({
            description: 'percentage of AP’s that need to be present in the first rrm batch',
            examples: [2],
          })
          .exactOptional(),
        rrm_max_batch_percentage: z
          .int()
          .meta({
            description: 'max percentage of AP’s that need to be present in each rrm batch',
            examples: [10],
          })
          .exactOptional(),
        rrm_mesh_upgrade: z
          .string()
          .meta({
            description:
              'sequential or parallel (default parallel). Whether to upgrade mesh AP’s parallelly or sequentially at the end of the upgrade',
          })
          .exactOptional(),
        rrm_node_order: z
          .enum(['fringe_to_center', 'center_to_fringe'])
          .default('fringe_to_center')
          .meta({
            description:
              'Used in rrm to determine whether to start upgrade from fringe or center AP’s',
          })
          .exactOptional(),
        rrm_slow_ramp: z
          .boolean()
          .meta({ description: 'true will make rrm batch sizes slowly ramp up' })
          .exactOptional(),
        snapshot: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Perform recovery snapshot after device is rebooted (Available on Junos OS devices)',
          })
          .exactOptional(),
        start_time: z
          .number()
          .meta({
            description: 'upgrade start time in epoch seconds, default is now',
            examples: [1624399840],
          })
          .exactOptional(),
        strategy: z
          .enum(['big_bang', 'canary', 'serial', 'rrm'])
          .default('big_bang')
          .meta({
            description:
              '`big_bang` (upgrade all at once), `serial` (one at a time), `canary` or `rrm`',
          })
          .exactOptional(),
        version: z
          .string()
          .min(1)
          .default('stable')
          .meta({ examples: ['3.1.5'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ id: z.uuid().meta({ readOnly: true }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdDevicesUpgradeUpgradeId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: z.uuid(),
      }),
    )
    .output(OrgDeviceUpgradeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdEvpnTopologies: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(JunosEvpnTopologySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdEvpnTopologies: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
        pod_names: z
          .record(z.string(), z.string())
          .meta({ description: 'Property key is the pod number' })
          .exactOptional(),
        switches: z
          .array(
            z.object({
              deviceprofile_id: z
                .string()
                .meta({ examples: ['6a1deab1-96df-4fa2-8455-d5253f943d06'] })
                .exactOptional(),
              downlink_ips: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
              downlinks: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
              esilaglinks: z.array(z.string()).exactOptional(),
              evpn_id: z.int().exactOptional(),
              mac: z.string().min(1).exactOptional(),
              pod: z
                .int()
                .min(1)
                .max(255)
                .default(1)
                .meta({
                  description:
                    'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
                })
                .exactOptional(),
              role: z
                .enum(['core', 'distribution', 'access', 'collapsed-core', 'none', 'esilag-access'])
                .meta({ description: 'use `role`==`none` to remove a switch from the topology' })
                .exactOptional(),
              site_id: z
                .string()
                .meta({ examples: ['1916d52a-4a90-11e5-8b45-1258369c38a9'] })
                .exactOptional(),
              uplinks: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
            }),
          )
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(JunosEvpnTopologySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
        pod_names: z
          .record(z.string(), z.string())
          .meta({ description: 'Property key is the pod number' })
          .exactOptional(),
        switches: z
          .array(
            z.object({
              deviceprofile_id: z
                .string()
                .meta({ examples: ['6a1deab1-96df-4fa2-8455-d5253f943d06'] })
                .exactOptional(),
              downlink_ips: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
              downlinks: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
              esilaglinks: z.array(z.string()).exactOptional(),
              evpn_id: z.int().exactOptional(),
              mac: z.string().min(1).exactOptional(),
              pod: z
                .int()
                .min(1)
                .max(255)
                .default(1)
                .meta({
                  description:
                    'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
                })
                .exactOptional(),
              role: z
                .enum(['core', 'distribution', 'access', 'collapsed-core', 'none', 'esilag-access'])
                .meta({ description: 'use `role`==`none` to remove a switch from the topology' })
                .exactOptional(),
              site_id: z
                .string()
                .meta({ examples: ['1916d52a-4a90-11e5-8b45-1258369c38a9'] })
                .exactOptional(),
              uplinks: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
            }),
          )
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(JunosEvpnTopologySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdGatewaytemplates: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(GatewaytemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdGatewaytemplates: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        additional_config_cmds: z.array(z.string()).exactOptional(),
        bgp_config: z.record(z.string(), JunosBgpConfigSchema).exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        dhcpd_config: z
          .record(
            z.string(),
            z.object({
              dns_servers: z.array(z.ipv4()).exactOptional(),
              dns_suffix: z.array(z.string()).exactOptional(),
              fixed_bindings: z
                .record(z.string(), z.object({ ip: z.ipv4(), name: z.string().exactOptional() }))
                .meta({ description: 'The property key is the device MAC address' })
                .exactOptional(),
              gateway: z.ipv4().exactOptional(),
              ip_end: z.ipv4().exactOptional(),
              ip_start: z.ipv4().exactOptional(),
              servers: z.array(z.ipv4()).exactOptional(),
              type: z.enum(['local', 'relay']).default('local').exactOptional(),
            }),
          )
          .meta({ description: 'The property key is the network name' })
          .exactOptional(),
        extra_routes: z
          .record(
            z.string(),
            z
              .object({ via: z.ipv4().exactOptional() })
              .meta({ description: 'The property key is a CIDR or name from `networks`' }),
          )
          .exactOptional(),
        gateway_matching: TemplateGatewayMatchingSchema.exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        ip_configs: z
          .record(
            z.string(),
            z.object({
              ip: z.ipv4().exactOptional(),
              netmask: z
                .string()
                .meta({ examples: ['/24'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The property key is the network name' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        networks: z
          .record(z.string(), NetworkSchema)
          .meta({ description: 'The property key is the network name' })
          .exactOptional(),
        oob_ip_config: JunosOobIpConfigSchema.exactOptional(),
        path_preferences: z
          .record(
            z.string(),
            z
              .object({
                paths: z
                  .object({
                    cost: z.int().exactOptional(),
                    gateway_ip: z
                      .string()
                      .meta({
                        description: 'if `type`==`local`, if a different gateway is desired',
                      })
                      .exactOptional(),
                    internet_access: z
                      .boolean()
                      .default(false)
                      .meta({
                        description:
                          'when `type`==`vpn`, if this vpn path can be used for internet',
                      })
                      .exactOptional(),
                    name: z.string().exactOptional(),
                    networks: z
                      .array(z.string())
                      .meta({ description: 'if `type`==`local`' })
                      .exactOptional(),
                    target_ips: z
                      .array(z.string())
                      .meta({
                        description: 'if `type`==`local`, if destination IP is to be replaced',
                      })
                      .exactOptional(),
                    type: z.enum(['local', 'wan', 'vpn', 'tunnel']).exactOptional(),
                  })
                  .exactOptional(),
                strategy: z
                  .enum(['ordered', 'weighted', 'ecmp'])
                  .default('ordered')
                  .exactOptional(),
              })
              .meta({ description: 'The property key is the path name' }),
          )
          .meta({ description: 'experimental' })
          .exactOptional(),
        port_config: z
          .record(z.string(), JunosPortConfigGatewaySchema)
          .meta({
            description: 'The property key is the port(s) name or range (e.g. "ge-0/0/0-10")',
          })
          .exactOptional(),
        routing_policies: z
          .record(z.string(), JunosRoutingPolicySchema)
          .meta({ description: 'The property key is the routing policy name' })
          .exactOptional(),
        service_policies: z
          .array(
            z.object({
              action: z.enum(['allow', 'deny']).default('allow').exactOptional(),
              ewf: z
                .array(
                  z.object({
                    alert_only: z.boolean().exactOptional(),
                    block_message: z
                      .string()
                      .meta({ examples: ['Access to this URL Category has been blocked'] })
                      .exactOptional(),
                    enabled: z.boolean().default(false).exactOptional(),
                    profille: z.enum(['strict', 'standard']).default('strict').exactOptional(),
                  }),
                )
                .exactOptional(),
              idp: JunosIdpConfigSchema.exactOptional(),
              local_routing: z
                .boolean()
                .default(false)
                .meta({ description: 'access within the same VRF' })
                .exactOptional(),
              name: z.string().exactOptional(),
              path_preferences: z
                .string()
                .meta({
                  description:
                    'by default, we derive all paths available and use them\noptionally, you can customize by using `path_preference`',
                })
                .exactOptional(),
              servicepolicy_id: z
                .uuid()
                .meta({
                  description:
                    'used to link servicepolicy defined at org level and overwrite some attributes',
                })
                .exactOptional(),
              services: z.array(z.string()).exactOptional(),
              tenants: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        tunnel_configs: z
          .record(z.string(), GatewaytemplateTunnelConfigsSchema)
          .meta({ description: 'Property key is the tunnel name' })
          .exactOptional(),
        type: z.enum(['standalone', 'spoke', 'hub']).default('standalone').exactOptional(),
      }),
    )
    .output(GatewaytemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        gatewaytemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(GatewaytemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        gatewaytemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        additional_config_cmds: z.array(z.string()).exactOptional(),
        bgp_config: z.record(z.string(), JunosBgpConfigSchema).exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        dhcpd_config: z
          .record(
            z.string(),
            z.object({
              dns_servers: z.array(z.ipv4()).exactOptional(),
              dns_suffix: z.array(z.string()).exactOptional(),
              fixed_bindings: z
                .record(z.string(), z.object({ ip: z.ipv4(), name: z.string().exactOptional() }))
                .meta({ description: 'The property key is the device MAC address' })
                .exactOptional(),
              gateway: z.ipv4().exactOptional(),
              ip_end: z.ipv4().exactOptional(),
              ip_start: z.ipv4().exactOptional(),
              servers: z.array(z.ipv4()).exactOptional(),
              type: z.enum(['local', 'relay']).default('local').exactOptional(),
            }),
          )
          .meta({ description: 'The property key is the network name' })
          .exactOptional(),
        extra_routes: z
          .record(
            z.string(),
            z
              .object({ via: z.ipv4().exactOptional() })
              .meta({ description: 'The property key is a CIDR or name from `networks`' }),
          )
          .exactOptional(),
        gateway_matching: TemplateGatewayMatchingSchema.exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        ip_configs: z
          .record(
            z.string(),
            z.object({
              ip: z.ipv4().exactOptional(),
              netmask: z
                .string()
                .meta({ examples: ['/24'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The property key is the network name' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        networks: z
          .record(z.string(), NetworkSchema)
          .meta({ description: 'The property key is the network name' })
          .exactOptional(),
        oob_ip_config: JunosOobIpConfigSchema.exactOptional(),
        path_preferences: z
          .record(
            z.string(),
            z
              .object({
                paths: z
                  .object({
                    cost: z.int().exactOptional(),
                    gateway_ip: z
                      .string()
                      .meta({
                        description: 'if `type`==`local`, if a different gateway is desired',
                      })
                      .exactOptional(),
                    internet_access: z
                      .boolean()
                      .default(false)
                      .meta({
                        description:
                          'when `type`==`vpn`, if this vpn path can be used for internet',
                      })
                      .exactOptional(),
                    name: z.string().exactOptional(),
                    networks: z
                      .array(z.string())
                      .meta({ description: 'if `type`==`local`' })
                      .exactOptional(),
                    target_ips: z
                      .array(z.string())
                      .meta({
                        description: 'if `type`==`local`, if destination IP is to be replaced',
                      })
                      .exactOptional(),
                    type: z.enum(['local', 'wan', 'vpn', 'tunnel']).exactOptional(),
                  })
                  .exactOptional(),
                strategy: z
                  .enum(['ordered', 'weighted', 'ecmp'])
                  .default('ordered')
                  .exactOptional(),
              })
              .meta({ description: 'The property key is the path name' }),
          )
          .meta({ description: 'experimental' })
          .exactOptional(),
        port_config: z
          .record(z.string(), JunosPortConfigGatewaySchema)
          .meta({
            description: 'The property key is the port(s) name or range (e.g. "ge-0/0/0-10")',
          })
          .exactOptional(),
        routing_policies: z
          .record(z.string(), JunosRoutingPolicySchema)
          .meta({ description: 'The property key is the routing policy name' })
          .exactOptional(),
        service_policies: z
          .array(
            z.object({
              action: z.enum(['allow', 'deny']).default('allow').exactOptional(),
              ewf: z
                .array(
                  z.object({
                    alert_only: z.boolean().exactOptional(),
                    block_message: z
                      .string()
                      .meta({ examples: ['Access to this URL Category has been blocked'] })
                      .exactOptional(),
                    enabled: z.boolean().default(false).exactOptional(),
                    profille: z.enum(['strict', 'standard']).default('strict').exactOptional(),
                  }),
                )
                .exactOptional(),
              idp: JunosIdpConfigSchema.exactOptional(),
              local_routing: z
                .boolean()
                .default(false)
                .meta({ description: 'access within the same VRF' })
                .exactOptional(),
              name: z.string().exactOptional(),
              path_preferences: z
                .string()
                .meta({
                  description:
                    'by default, we derive all paths available and use them\noptionally, you can customize by using `path_preference`',
                })
                .exactOptional(),
              servicepolicy_id: z
                .uuid()
                .meta({
                  description:
                    'used to link servicepolicy defined at org level and overwrite some attributes',
                })
                .exactOptional(),
              services: z.array(z.string()).exactOptional(),
              tenants: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        tunnel_configs: z
          .record(z.string(), GatewaytemplateTunnelConfigsSchema)
          .meta({ description: 'Property key is the tunnel name' })
          .exactOptional(),
        type: z.enum(['standalone', 'spoke', 'hub']).default('standalone').exactOptional(),
      }),
    )
    .output(GatewaytemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        gatewaytemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdGuests: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(GuestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdGuestsCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.enum(['auth_method', 'ssid', 'company']).default('auth_method').exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdGuestsSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.string().exactOptional(),
        auth_method: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string(),
        results: z
          .array(
            z.object({
              ap: z.string(),
              auth_method: z.string(),
              authorized_expiring_time: z.number(),
              authorized_time: z.number(),
              company: z.string(),
              email: z.string(),
              name: z.string(),
              ssid: z.string(),
              timestamp: z.number(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdGuestsGuestMac: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(GuestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdGuestsGuestMac: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
        authorized: z
          .boolean()
          .meta({ description: 'whether the guest is current authorized' })
          .exactOptional(),
        authorized_expiring_time: z
          .int()
          .meta({ description: 'when the authorization would expire', examples: [1480704955] })
          .exactOptional(),
        authorized_time: z
          .int()
          .meta({ description: 'when the guest was authorized', examples: [1480704355] })
          .exactOptional(),
        company: z
          .string()
          .meta({ description: 'optional, the info provided by user', examples: ['abc'] })
          .exactOptional(),
        email: z
          .email()
          .meta({ description: 'optional, the info provided by user', examples: ['john@abc.com'] })
          .exactOptional(),
        field1: z
          .string()
          .meta({ description: 'optional, the info provided by user' })
          .exactOptional(),
        field2: z.string().exactOptional(),
        field3: z.string().exactOptional(),
        field4: z.string().exactOptional(),
        mac: z.string().meta({ description: 'mac' }).exactOptional(),
        minutes: z
          .int()
          .meta({ description: 'minutes, the maximum is 259200 (180 days)' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'optional, the info provided by user', examples: ['John Smith'] })
          .exactOptional(),
        ssid: z
          .string()
          .meta({ examples: ['Guest-SSID'], readOnly: true })
          .exactOptional(),
        wlan_id: z
          .uuid()
          .meta({ examples: ['6748cfa6-4e12-11e6-9188-0242ac110007'], readOnly: true })
          .exactOptional(),
      }),
    )
    .output(GuestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdGuestsGuestMac: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdInsightsSitesSle: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sle: z.enum(['wan', 'wired', 'wifi']).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.union([
        OrgSiteSleWifiResponseSchema,
        OrgSiteSleWiredResponseSchema,
        OrgSiteSleWanResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdInsightsMetric: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
        sle: z.string().exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          end: z.number(),
          interval: z.number(),
          limit: z.number(),
          results: z
            .array(z.record(z.string(), z.any()))
            .refine((val) => new Set(val).size === val.length),
          start: z.number(),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdInventory: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        serial: z.string().exactOptional(),
        model: z.string().exactOptional(),
        type: z.enum(['ap', 'switch', 'gateway', 'mxedge']).default('ap').exactOptional(),
        mac: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        vc_mac: z.string().exactOptional(),
        vc: z.string().exactOptional(),
        unassigned: z.boolean().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(z.array(InventorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdInventory: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        disable_auto_config: z
          .boolean()
          .default(false)
          .meta({
            description:
              'if `op`==`assign`, a cloud-ready switch/gateway will be managed/configured by Mist by default, this disabled the behavior',
          })
          .exactOptional(),
        macs: z
          .array(z.string())
          .meta({
            description:
              'if `op`==`assign`, `op`==`unassign`,  `op`==`manage`or `op`==`unmanage` , list of MAC, e.g. ["5c5b350e0001"]',
          })
          .exactOptional(),
        managed: z
          .boolean()
          .default(false)
          .meta({
            description:
              'if `op`==`assign`, an adopted switch/gateway will not be managed/configured by Mist by default, this enables the behavior',
          })
          .exactOptional(),
        no_reassign: z
          .boolean()
          .meta({
            description:
              'if `op`==`assign`, if true, treat site assignment against an already assigned AP as error',
          })
          .exactOptional(),
        op: z
          .enum(['assign', 'unassign', 'delete', 'manage', 'unmanage'])
          .meta({
            description:
              '* if `op`== `manage`: Upgrade to mist-managed\n* if `op`== `unmanage`: Downgrade to basic monitoring\n* if `op`== `assign`: Assign inventory to a site\n* if `op`== `unassign`: Unassign inventory to a site\n* if `op`== `delete`: Delete multiple inventory from org\n',
          }),
        serials: z
          .array(z.string())
          .meta({
            description: 'if `op`==`delete`, list of serial numbers, e.g. ["FXLH2015150025"]',
          })
          .exactOptional(),
        site_id: z
          .uuid()
          .meta({ description: 'if `op`==`assign`, target site id' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        error: z.array(z.string()),
        op: z.enum(['delete', 'assign']),
        success: z.array(z.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdInventory: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: z
          .array(z.string().meta({ examples: ['6JG8E-PTFV2-A9Z2N'] }))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'List of device Claim Codes' }),
      }),
    )
    .output(ResponseInventorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdInventoryReevaluateAutoAssignment: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdInventoryReplace: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        discard: z
          .array(z.string())
          .meta({ description: 'attributes that you don’t want to copy' })
          .exactOptional(),
        inventory_mac: z
          .string()
          .meta({
            description:
              'mac of the inventory that will be replacing the old one. It has to be claimed and unassigned.',
          }),
        mac: z.string().meta({ description: 'device mac' }),
        site_id: z.uuid().meta({ description: 'the site_id of the device to be replaced' }),
      }),
    )
    .output(
      z.object({
        error: z.array(z.string()),
        op: z.enum(['delete', 'assign']),
        success: z.array(z.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdInvites: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        email: z.email(),
        enable_two_factor: z.boolean().meta({ readOnly: true }).exactOptional(),
        first_name: z
          .string()
          .meta({ description: 'for an invite, this is the original first name used' }),
        hours: z
          .int()
          .min(1)
          .max(168)
          .default(24)
          .meta({ description: 'how long the invite should be valid' })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'for an invite, this is the original last name used' }),
        oauth_google: z.boolean().meta({ readOnly: true }).exactOptional(),
        phone: z
          .string()
          .meta({ description: 'phone number (numbers only, including country code)' })
          .exactOptional(),
        phone2: z
          .string()
          .meta({ description: 'secondary phone number (numbers only, including country code)' })
          .exactOptional(),
        privileges: z
          .array(PrivilegesSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'list of privileges the admin has on the MSP / Orgs / OrgGroups',
            readOnly: true,
          })
          .exactOptional(),
        session_expiry: z.int().meta({ readOnly: true }).exactOptional(),
        tags: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
        two_factor_verified: z
          .boolean()
          .meta({ description: 'two factor status', readOnly: true })
          .exactOptional(),
        via_sso: z
          .string()
          .meta({
            description:
              'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdInvitesInviteId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        invite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        email: z.email(),
        enable_two_factor: z.boolean().meta({ readOnly: true }).exactOptional(),
        first_name: z
          .string()
          .meta({ description: 'for an invite, this is the original first name used' }),
        hours: z
          .int()
          .min(1)
          .max(168)
          .default(24)
          .meta({ description: 'how long the invite should be valid' })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'for an invite, this is the original last name used' }),
        oauth_google: z.boolean().meta({ readOnly: true }).exactOptional(),
        phone: z
          .string()
          .meta({ description: 'phone number (numbers only, including country code)' })
          .exactOptional(),
        phone2: z
          .string()
          .meta({ description: 'secondary phone number (numbers only, including country code)' })
          .exactOptional(),
        privileges: z
          .array(PrivilegesSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'list of privileges the admin has on the MSP / Orgs / OrgGroups',
            readOnly: true,
          })
          .exactOptional(),
        session_expiry: z.int().meta({ readOnly: true }).exactOptional(),
        tags: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
        two_factor_verified: z
          .boolean()
          .meta({ description: 'two factor status', readOnly: true })
          .exactOptional(),
        via_sso: z
          .string()
          .meta({
            description:
              'an admin alogin via_sso is more restircted. (password and email cannot be changed)',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdInvitesInviteId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        invite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdJsiDevices: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        limit: z.int().min(0).default(100).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        model: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        mac: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          ext_ip: z.string().meta({ description: 'when available' }).exactOptional(),
          last_seen: z.int().exactOptional(),
          mac: z.string().exactOptional(),
          model: z.string().exactOptional(),
          serial: z.string().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdJsiDevicesOutboundSshCmd: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({ cmd: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdJsiDevicesDeviceMacShell: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(z.object({ session: z.string().exactOptional(), url: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdJsiDevicesDeviceMacUpgrade: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
        version: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdJsiInventory: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        limit: z.int().min(0).default(100).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        model: z.string().exactOptional(),
        serial: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          contract_end_time: z.int().exactOptional(),
          contract_id: z.string().exactOptional(),
          contract_sku: z.string().exactOptional(),
          contract_start_time: z.int().exactOptional(),
          customer_po: z
            .string()
            .meta({ description: 'po number associated with this SKU' })
            .exactOptional(),
          distributor: z.string().meta({ description: 'distributor name' }).exactOptional(),
          eol_time: z.int().meta({ description: 'end of life time' }).exactOptional(),
          eos_time: z.int().meta({ description: 'end of support time' }).exactOptional(),
          installed_address: z
            .string()
            .meta({
              description:
                'address where the device is installed. It is a combination of address , region , country , zip',
            })
            .exactOptional(),
          model: z
            .string()
            .meta({ description: 'model of the install base inventory' })
            .exactOptional(),
          order_id: z
            .string()
            .meta({ description: 'order ID associated with this SKU' })
            .exactOptional(),
          reseller: z.string().meta({ description: 'reseller name' }).exactOptional(),
          serial: z
            .string()
            .meta({ description: 'serial Number of the inventory' })
            .exactOptional(),
          sku: z.string().meta({ description: 'serviceable device stock' }).exactOptional(),
          type: z.enum(['ap', 'switch', 'gateway']).exactOptional(),
          warranty_end_time: z.int().exactOptional(),
          warranty_start_time: z.int().exactOptional(),
          warranty_type: z.string().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdJunosRegisterCmd: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .object({
          registration_code: z
            .string()
            .min(1)
            .meta({ description: 'Mist org-level registration code (JWT)' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdLicenses: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(LicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdLicenses: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        amendment_id: z
          .uuid()
          .meta({ description: 'if `op`==`unamend`, the ID of the operation to cancel' })
          .exactOptional(),
        dst_org_id: z
          .uuid()
          .meta({ description: 'if `op`==`amend`, the id of the org where the licence is moved' })
          .exactOptional(),
        notes: z.string().meta({ description: 'if `op`==`annotate`' }).exactOptional(),
        op: z
          .enum(['amend', 'unamend', 'delete', 'annotate'])
          .meta({ description: 'to move a license, use the `amend` operation' }),
        quantity: z
          .int()
          .meta({ description: 'if `op`==`amend`, the number of licences to mo' })
          .exactOptional(),
        subscription_id: z
          .string()
          .meta({ description: 'if `op`==`amend`, the ID of the subscription to use' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdLicensesUsages: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(
          z.object({
            for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
            fully_loaded: z
              .record(z.string(), z.int().meta({ readOnly: true }))
              .meta({
                description: 'The property key is the service name (e.g. "SUB-MAN")',
                readOnly: true,
              })
              .exactOptional(),
            num_devices: z.int().meta({ readOnly: true }),
            site_id: z.uuid().meta({ readOnly: true }),
            usages: z
              .record(z.string(), z.int().meta({ readOnly: true }))
              .meta({
                description:
                  'subscriptions and their quantities. The property key is the service name (e.g. "SUB-MAN")',
                readOnly: true,
              }),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdLogs: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_id: z.string().exactOptional(),
        admin_name: z.string().exactOptional(),
        message: z.string().exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(
            z.object({
              admin_id: z.uuid().nullable().meta({ description: 'admin id', readOnly: true }),
              admin_name: z
                .string()
                .nullable()
                .meta({
                  description: 'name of the admin that performs the action',
                  readOnly: true,
                }),
              after: z
                .object({})
                .meta({ description: 'field values after the change', readOnly: true })
                .exactOptional(),
              before: z
                .object({})
                .meta({ description: 'field values prior to the change', readOnly: true })
                .exactOptional(),
              for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
              id: z.uuid().meta({ readOnly: true }).exactOptional(),
              message: z.string().meta({ description: 'log message', readOnly: true }),
              org_id: z.uuid().meta({ description: 'org id', readOnly: true }),
              site_id: z.uuid().meta({ description: 'site id', readOnly: true }),
              timestamp: z.number().meta({ description: 'start time, in epoch', readOnly: true }),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdLogsCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.enum(['admin_id', 'admin_name', 'message', 'site_id']).default('admin_name'),
        admin_id: z.string().exactOptional(),
        admin_name: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        message: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMapsImport: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .object({
          aps: z
            .array(
              z.object({
                action: z
                  .enum([
                    'placed',
                    'assigned-placed',
                    'named-placed',
                    'assigned-named-placed',
                    'ignored',
                  ])
                  .exactOptional(),
                floorplan_id: z.string().min(1).exactOptional(),
                height: z.number().exactOptional(),
                mac: z.string().min(1),
                map_id: z.string().min(1).exactOptional(),
                orientation: z.number().exactOptional(),
                reason: z.string().min(1).exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          floorplans: z
            .array(
              z.object({
                action: z.enum(['imported', 'ignored']).exactOptional(),
                id: z.string().min(1).exactOptional(),
                map_id: z.string().min(1).exactOptional(),
                name: z.string().min(1).exactOptional(),
                reason: z.string().min(1).exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          site_id: z.string().min(1),
          summary: z
            .object({
              num_ap_assigned: z.number(),
              num_inv_assigned: z.number().exactOptional(),
              num_map_assigned: z.number().exactOptional(),
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxclusters: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(MxclusterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxclusters: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mist_das: MxedgeDasSchema.exactOptional(),
        mist_nac: MxclusterNacSchema.exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
        proxy: z
          .object({
            url: z
              .string()
              .meta({ examples: ['http://proxy.corp.com:8080/'] })
              .exactOptional(),
          })
          .meta({ description: 'Proxy Configuration to talk to Mist' })
          .exactOptional(),
        radsec: MxclusterRadsecSchema.exactOptional(),
        radsec_tls: z.object({ keypair: z.string().exactOptional() }).exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        tunterm_ap_subnets: z
          .array(z.string())
          .meta({ description: 'list of subnets where we allow AP to establish Mist Tunnels from' })
          .exactOptional(),
        tunterm_dhcpd_config: z
          .looseObject({
            enabled: z.boolean().default(false).exactOptional(),
            servers: z.array(z.string()).exactOptional(),
            type: z.literal('relay').default('relay').exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['enabled', 'servers', 'type'].includes(key) ||
                z
                  .object({
                    enabled: z.boolean().default(false).exactOptional(),
                    servers: z.array(z.string()).exactOptional(),
                    type: z.literal('relay').default('relay').exactOptional(),
                  })
                  .safeParse(value).success,
            ),
          )
          .meta({
            description:
              'DHCP server/relay configuration of Mist Tunneled VLANs. The property key is the VLAN ID',
          })
          .exactOptional(),
        tunterm_extra_routes: z
          .record(z.string(), z.object({ via: z.string().exactOptional() }))
          .meta({ description: 'extra routes for Mist Tunneled VLANs. The property key is a CIDR' })
          .exactOptional(),
        tunterm_hosts: z
          .array(z.string())
          .meta({
            description:
              'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
          })
          .exactOptional(),
        tunterm_hosts_order: z
          .array(z.int())
          .meta({ description: 'list of index of tunterm_hosts' })
          .exactOptional(),
        tunterm_hosts_selection: z
          .enum(['shuffle', 'shuffle-by-site', 'ordered'])
          .default('shuffle')
          .meta({
            description:
              'Ordering of tunterm_hosts for mxedge within the same mxcluster. \n* When `shuffle`, the ordering of tunterm_hosts is randomized by the device’s MAC. \n* When `shuffle-by-site`, we shuffle by site_id+tunnel_id (so when client connects to a specific Tunnel, it will go to the same (order of) mxedge, and we load-balancing between tunnels). \n* When `ordered`, the order is decided by tunterm_hosts_order',
          })
          .exactOptional(),
        tunterm_monitoring: z.array(SiteTuntermMonitoringSchema).exactOptional(),
        tunterm_monitoring_disabled: z.boolean().exactOptional(),
      }),
    )
    .output(MxclusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxclustersMxclusterId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxcluster_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(MxclusterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdMxclustersMxclusterId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxcluster_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mist_das: MxedgeDasSchema.exactOptional(),
        mist_nac: MxclusterNacSchema.exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
        proxy: z
          .object({
            url: z
              .string()
              .meta({ examples: ['http://proxy.corp.com:8080/'] })
              .exactOptional(),
          })
          .meta({ description: 'Proxy Configuration to talk to Mist' })
          .exactOptional(),
        radsec: MxclusterRadsecSchema.exactOptional(),
        radsec_tls: z.object({ keypair: z.string().exactOptional() }).exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        tunterm_ap_subnets: z
          .array(z.string())
          .meta({ description: 'list of subnets where we allow AP to establish Mist Tunnels from' })
          .exactOptional(),
        tunterm_dhcpd_config: z
          .looseObject({
            enabled: z.boolean().default(false).exactOptional(),
            servers: z.array(z.string()).exactOptional(),
            type: z.literal('relay').default('relay').exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['enabled', 'servers', 'type'].includes(key) ||
                z
                  .object({
                    enabled: z.boolean().default(false).exactOptional(),
                    servers: z.array(z.string()).exactOptional(),
                    type: z.literal('relay').default('relay').exactOptional(),
                  })
                  .safeParse(value).success,
            ),
          )
          .meta({
            description:
              'DHCP server/relay configuration of Mist Tunneled VLANs. The property key is the VLAN ID',
          })
          .exactOptional(),
        tunterm_extra_routes: z
          .record(z.string(), z.object({ via: z.string().exactOptional() }))
          .meta({ description: 'extra routes for Mist Tunneled VLANs. The property key is a CIDR' })
          .exactOptional(),
        tunterm_hosts: z
          .array(z.string())
          .meta({
            description:
              'hostnames or IPs where a Mist Tunnel will use as the Peer (i.e. they are reachable from AP)',
          })
          .exactOptional(),
        tunterm_hosts_order: z
          .array(z.int())
          .meta({ description: 'list of index of tunterm_hosts' })
          .exactOptional(),
        tunterm_hosts_selection: z
          .enum(['shuffle', 'shuffle-by-site', 'ordered'])
          .default('shuffle')
          .meta({
            description:
              'Ordering of tunterm_hosts for mxedge within the same mxcluster. \n* When `shuffle`, the ordering of tunterm_hosts is randomized by the device’s MAC. \n* When `shuffle-by-site`, we shuffle by site_id+tunnel_id (so when client connects to a specific Tunnel, it will go to the same (order of) mxedge, and we load-balancing between tunnels). \n* When `ordered`, the order is decided by tunterm_hosts_order',
          })
          .exactOptional(),
        tunterm_monitoring: z.array(SiteTuntermMonitoringSchema).exactOptional(),
        tunterm_monitoring_disabled: z.boolean().exactOptional(),
      }),
    )
    .output(MxclusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdMxclustersMxclusterId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxcluster_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxedges: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        for_sites: z.enum(['any', 'true', 'false']).default('any').exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(z.array(MxedgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedges: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z
          .uuid()
          .meta({ examples: ['95ddd29a-6a3c-929e-a431-51a5b09f36a6'], readOnly: true })
          .exactOptional(),
        magic: z
          .string()
          .meta({ examples: ['L-NpT5gi-ADR8WTFd4EiQPY3cP5WdSoD'], readOnly: true })
          .exactOptional(),
        model: z.string().meta({ examples: ['ME-100'] }),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        mxagent_registered: z.boolean().meta({ readOnly: true }).exactOptional(),
        mxcluster_id: z
          .uuid()
          .meta({
            description: 'MxCluster this MxEdge belongs to',
            examples: ['572586b7-f97b-a22b-526c-8b97a3f609c4'],
          })
          .exactOptional(),
        mxedge_mgmt: z
          .object({
            mist_password: z
              .string()
              .meta({ examples: ['MIST_PASSWORD'] })
              .exactOptional(),
            root_password: z
              .string()
              .meta({ examples: ['ROOT_PASSWORD'] })
              .exactOptional(),
          })
          .exactOptional(),
        name: z.string().meta({ examples: ['Guest'] }),
        ntp_servers: z.array(z.string()).exactOptional(),
        oob_ip_config: z
          .object({
            dns: z
              .array(z.string().meta({ examples: ['"8.8.8.8"'] }))
              .default(['8.8.8.8', '8.8.4.4'])
              .meta({ description: 'if `type`=`static`' })
              .exactOptional(),
            gateway: z
              .string()
              .meta({ description: 'if `type`=`static`', examples: ['10.2.1.254'] })
              .exactOptional(),
            ip: z
              .string()
              .meta({ description: 'if `type`=`static`', examples: ['10.2.1.2'] })
              .exactOptional(),
            netmask: z
              .string()
              .meta({ description: 'if `type`=`static`', examples: ['255.255.255.0'] })
              .exactOptional(),
            type: z
              .enum(['static', 'dhcp'])
              .default('dhcp')
              .meta({ examples: ['static'] })
              .exactOptional(),
          })
          .meta({
            description: 'ip configuration of the Mist Edge out-of-band management interface',
          })
          .exactOptional(),
        proxy: z
          .object({
            url: z
              .string()
              .meta({
                description: 'Proxy Configuration to talk to Mist',
                examples: ['http://proxy.internal:8080/'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        services: z
          .array(z.string().default('tunterm'))
          .meta({ description: 'list of services to run, tunterm only for now' })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        tunterm_dhcpd_config: z
          .looseObject({
            enabled: z.boolean().default(false).exactOptional(),
            servers: z
              .array(z.string())
              .meta({ description: 'list of DHCP servers; required if `type`==`relay`' })
              .exactOptional(),
            type: z.literal('relay').default('relay').exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['enabled', 'servers', 'type'].includes(key) ||
                z
                  .object({
                    enabled: z.boolean().default(false).exactOptional(),
                    servers: z
                      .array(z.string())
                      .meta({ description: 'list of DHCP servers; required if `type`==`relay`' })
                      .exactOptional(),
                    type: z.literal('relay').default('relay').exactOptional(),
                  })
                  .safeParse(value).success,
            ),
          )
          .meta({ description: 'global and per-VLAN. The property key is the VLAN ID' })
          .exactOptional(),
        tunterm_extra_routes: z
          .record(z.string(), z.object({ via: z.string().exactOptional() }))
          .meta({ description: 'The property key is a CIDR' })
          .exactOptional(),
        tunterm_igmp_snooping_config: z
          .object({
            enabled: z.boolean().default(false).exactOptional(),
            querier: z
              .object({
                max_response_time: z
                  .int()
                  .meta({
                    description: 'querier’s query response interval, in tenths-of-seconds',
                    examples: [10],
                  })
                  .exactOptional(),
                mtu: z
                  .int()
                  .meta({
                    description: 'the MTU we use (needed when forming large IGMPv3 Reports)',
                    examples: [1500],
                  })
                  .exactOptional(),
                query_interval: z
                  .int()
                  .meta({ description: 'querier’s query interval, in seconds', examples: [125] })
                  .exactOptional(),
                robustness: z
                  .int()
                  .min(1)
                  .max(7)
                  .meta({ description: 'querier’s robustness ' })
                  .exactOptional(),
                version: z
                  .int()
                  .meta({ description: 'querier’s maximum protocol version', examples: [3] })
                  .exactOptional(),
              })
              .exactOptional(),
            vlan_ids: z
              .array(z.int().meta({ examples: [2] }))
              .meta({ description: 'the list of vlans on which tunterm performs IGMP snooping' })
              .exactOptional(),
          })
          .exactOptional(),
        tunterm_ip_config: z
          .object({
            gateway: z.string().meta({ examples: ['10.2.1.254'] }),
            ip: z.string().meta({ description: 'untagged VLAN', examples: ['10.2.1.1'] }),
            netmask: z.string().meta({ examples: ['255.255.255.0'] }),
          })
          .meta({ description: 'ip configuration of the Mist Tunnel interface' })
          .exactOptional(),
        tunterm_monitoring: z.array(SiteTuntermMonitoringSchema).exactOptional(),
        tunterm_other_ip_configs: z
          .record(z.string(), z.object({ ip: z.string(), netmask: z.string() }))
          .meta({ description: 'ip configs by VLAN ID. The property key is the VLAN ID' })
          .exactOptional(),
        tunterm_port_config: z
          .object({
            downstream_ports: z
              .array(z.string())
              .meta({ description: 'list of ports to be used for downstream (to AP) purpose' })
              .exactOptional(),
            separate_upstream_downstream: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'weather to separate upstream / downstream ports. default is false where all ports will be used.',
              })
              .exactOptional(),
            upstream_port_vlan_id: z
              .int()
              .default(1)
              .meta({ description: 'native VLAN id for upstream ports', examples: [30] })
              .exactOptional(),
            upstream_ports: z
              .array(z.string())
              .meta({ description: 'list of ports to be used for upstrea purpose (to LAN)' })
              .exactOptional(),
          })
          .meta({ description: 'ethernet port configurations' })
          .exactOptional(),
        tunterm_registered: z.boolean().meta({ readOnly: true }).exactOptional(),
        tunterm_switch_config: z
          .looseObject({ enabled: z.boolean().exactOptional() })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['enabled'].includes(key) ||
                z
                  .object({
                    port_vlan_id: z.int().exactOptional(),
                    vlan_ids: z.array(z.union([z.int(), z.string()])).exactOptional(),
                  })
                  .safeParse(value).success,
            ),
          )
          .meta({ description: 'if custom vlan settings are desired' })
          .exactOptional(),
        versions: z
          .object({ mxagent: z.string().exactOptional(), tuntnerm: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .output(MxedgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesAssign: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_ids: z.array(z.string()),
        site_id: z.string(),
      }),
    )
    .output(z.object({ success: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesClaim: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        code: z.string(),
      }),
    )
    .output(z.object({ id: z.uuid(), magic: z.string() }).meta({ description: '' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesUnassign: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_ids: z.array(z.string()),
      }),
    )
    .output(z.object({ success: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxedgesUpgrade: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(MxedgeUpgradeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesUpgrade: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        allow_downgrades: z
          .object({
            mxagent: z.boolean().default(false).exactOptional(),
            mxdas: z.boolean().default(false).exactOptional(),
            mxocproxy: z.boolean().default(false).exactOptional(),
            radsecproxy: z.boolean().default(false).exactOptional(),
            tunterm: z.boolean().default(false).exactOptional(),
          })
          .meta({
            description:
              'whether downgrade is allowed when running version is higher than expected version for each service',
          })
          .exactOptional(),
        channel: z
          .enum(['stable', 'beta', 'alpha'])
          .default('stable')
          .meta({ description: 'upgrade channel to follow, stable (default) / beta / alpha' })
          .exactOptional(),
        distro: z
          .string()
          .meta({
            description:
              'distro upgrade, optional, to specific codename (e.g. bullseye) with highest qualified versions',
          })
          .exactOptional(),
        mxedge_ids: z
          .array(z.uuid())
          .meta({
            description:
              'list of mxedge IDs to upgrade. If not specified, it means all the org mxedges.',
          }),
        strategy: z
          .enum(['big_bang', 'serial'])
          .default('big_bang')
          .meta({ description: '* `big_bang`: upgrade all at once\n* `serial`: one at a time\n' })
          .exactOptional(),
        versions: z
          .object({
            mxagent: z.string(),
            mxdas: z.string().exactOptional(),
            mxocproxy: z.string().exactOptional(),
            radsecproxy: z.string().exactOptional(),
            tunterm: z.string(),
          })
          .meta({
            description:
              'version to upgrade for each service, optional (ignored if distro upgrade)',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxedgesUpgradeUpgradeId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(MxedgeUpgradeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxedgesVersion: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        channel: z.enum(['stable', 'beta', 'alpha']).default('stable').exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            default: z.boolean().exactOptional(),
            package: z.string(),
            version: z.string(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxedgesMxedgeId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(MxedgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdMxedgesMxedgeId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z
          .uuid()
          .meta({ examples: ['95ddd29a-6a3c-929e-a431-51a5b09f36a6'], readOnly: true })
          .exactOptional(),
        magic: z
          .string()
          .meta({ examples: ['L-NpT5gi-ADR8WTFd4EiQPY3cP5WdSoD'], readOnly: true })
          .exactOptional(),
        model: z.string().meta({ examples: ['ME-100'] }),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        mxagent_registered: z.boolean().meta({ readOnly: true }).exactOptional(),
        mxcluster_id: z
          .uuid()
          .meta({
            description: 'MxCluster this MxEdge belongs to',
            examples: ['572586b7-f97b-a22b-526c-8b97a3f609c4'],
          })
          .exactOptional(),
        mxedge_mgmt: z
          .object({
            mist_password: z
              .string()
              .meta({ examples: ['MIST_PASSWORD'] })
              .exactOptional(),
            root_password: z
              .string()
              .meta({ examples: ['ROOT_PASSWORD'] })
              .exactOptional(),
          })
          .exactOptional(),
        name: z.string().meta({ examples: ['Guest'] }),
        ntp_servers: z.array(z.string()).exactOptional(),
        oob_ip_config: z
          .object({
            dns: z
              .array(z.string().meta({ examples: ['"8.8.8.8"'] }))
              .default(['8.8.8.8', '8.8.4.4'])
              .meta({ description: 'if `type`=`static`' })
              .exactOptional(),
            gateway: z
              .string()
              .meta({ description: 'if `type`=`static`', examples: ['10.2.1.254'] })
              .exactOptional(),
            ip: z
              .string()
              .meta({ description: 'if `type`=`static`', examples: ['10.2.1.2'] })
              .exactOptional(),
            netmask: z
              .string()
              .meta({ description: 'if `type`=`static`', examples: ['255.255.255.0'] })
              .exactOptional(),
            type: z
              .enum(['static', 'dhcp'])
              .default('dhcp')
              .meta({ examples: ['static'] })
              .exactOptional(),
          })
          .meta({
            description: 'ip configuration of the Mist Edge out-of-band management interface',
          })
          .exactOptional(),
        proxy: z
          .object({
            url: z
              .string()
              .meta({
                description: 'Proxy Configuration to talk to Mist',
                examples: ['http://proxy.internal:8080/'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        services: z
          .array(z.string().default('tunterm'))
          .meta({ description: 'list of services to run, tunterm only for now' })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        tunterm_dhcpd_config: z
          .looseObject({
            enabled: z.boolean().default(false).exactOptional(),
            servers: z
              .array(z.string())
              .meta({ description: 'list of DHCP servers; required if `type`==`relay`' })
              .exactOptional(),
            type: z.literal('relay').default('relay').exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['enabled', 'servers', 'type'].includes(key) ||
                z
                  .object({
                    enabled: z.boolean().default(false).exactOptional(),
                    servers: z
                      .array(z.string())
                      .meta({ description: 'list of DHCP servers; required if `type`==`relay`' })
                      .exactOptional(),
                    type: z.literal('relay').default('relay').exactOptional(),
                  })
                  .safeParse(value).success,
            ),
          )
          .meta({ description: 'global and per-VLAN. The property key is the VLAN ID' })
          .exactOptional(),
        tunterm_extra_routes: z
          .record(z.string(), z.object({ via: z.string().exactOptional() }))
          .meta({ description: 'The property key is a CIDR' })
          .exactOptional(),
        tunterm_igmp_snooping_config: z
          .object({
            enabled: z.boolean().default(false).exactOptional(),
            querier: z
              .object({
                max_response_time: z
                  .int()
                  .meta({
                    description: 'querier’s query response interval, in tenths-of-seconds',
                    examples: [10],
                  })
                  .exactOptional(),
                mtu: z
                  .int()
                  .meta({
                    description: 'the MTU we use (needed when forming large IGMPv3 Reports)',
                    examples: [1500],
                  })
                  .exactOptional(),
                query_interval: z
                  .int()
                  .meta({ description: 'querier’s query interval, in seconds', examples: [125] })
                  .exactOptional(),
                robustness: z
                  .int()
                  .min(1)
                  .max(7)
                  .meta({ description: 'querier’s robustness ' })
                  .exactOptional(),
                version: z
                  .int()
                  .meta({ description: 'querier’s maximum protocol version', examples: [3] })
                  .exactOptional(),
              })
              .exactOptional(),
            vlan_ids: z
              .array(z.int().meta({ examples: [2] }))
              .meta({ description: 'the list of vlans on which tunterm performs IGMP snooping' })
              .exactOptional(),
          })
          .exactOptional(),
        tunterm_ip_config: z
          .object({
            gateway: z.string().meta({ examples: ['10.2.1.254'] }),
            ip: z.string().meta({ description: 'untagged VLAN', examples: ['10.2.1.1'] }),
            netmask: z.string().meta({ examples: ['255.255.255.0'] }),
          })
          .meta({ description: 'ip configuration of the Mist Tunnel interface' })
          .exactOptional(),
        tunterm_monitoring: z.array(SiteTuntermMonitoringSchema).exactOptional(),
        tunterm_other_ip_configs: z
          .record(z.string(), z.object({ ip: z.string(), netmask: z.string() }))
          .meta({ description: 'ip configs by VLAN ID. The property key is the VLAN ID' })
          .exactOptional(),
        tunterm_port_config: z
          .object({
            downstream_ports: z
              .array(z.string())
              .meta({ description: 'list of ports to be used for downstream (to AP) purpose' })
              .exactOptional(),
            separate_upstream_downstream: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'weather to separate upstream / downstream ports. default is false where all ports will be used.',
              })
              .exactOptional(),
            upstream_port_vlan_id: z
              .int()
              .default(1)
              .meta({ description: 'native VLAN id for upstream ports', examples: [30] })
              .exactOptional(),
            upstream_ports: z
              .array(z.string())
              .meta({ description: 'list of ports to be used for upstrea purpose (to LAN)' })
              .exactOptional(),
          })
          .meta({ description: 'ethernet port configurations' })
          .exactOptional(),
        tunterm_registered: z.boolean().meta({ readOnly: true }).exactOptional(),
        tunterm_switch_config: z
          .looseObject({ enabled: z.boolean().exactOptional() })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['enabled'].includes(key) ||
                z
                  .object({
                    port_vlan_id: z.int().exactOptional(),
                    vlan_ids: z.array(z.union([z.int(), z.string()])).exactOptional(),
                  })
                  .safeParse(value).success,
            ),
          )
          .meta({ description: 'if custom vlan settings are desired' })
          .exactOptional(),
        versions: z
          .object({ mxagent: z.string().exactOptional(), tuntnerm: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .output(MxedgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdMxedgesMxedgeId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesMxedgeIdRestart: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesMxedgeIdServicesTuntermBouncePort: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        hold_time: z
          .int()
          .meta({ description: 'in milli seconds, hold time between multiple port bounces' })
          .exactOptional(),
        ports: z.array(z.string()).meta({ description: 'list of ports to bounce' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesMxedgeIdServicesNameAction: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        name: z.enum(['tunterm', 'radsecproxy', 'mxagent', 'mxocproxy', 'mxdas']),
        action: z.enum(['restart', 'start', 'stop']),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesMxedgeIdSupport: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesMxedgeIdUnregister: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxedgesMxedgeIdUpgrade: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        channel: z
          .enum(['stable', 'beta', 'alpha'])
          .default('stable')
          .meta({ description: 'upgrade channel to follow, stable (default) / beta / alpha' })
          .exactOptional(),
        mxedge_ids: z
          .array(z.string())
          .meta({ description: 'list of mxedge IDs to upgrade' })
          .exactOptional(),
        versions: z
          .object({
            mxagent: z.string().default('current').exactOptional(),
            tunterm: z.string().default('current').exactOptional(),
          })
          .meta({
            description:
              'version to upgrade for each service, optional, current (assumed) / latest / default / specific version (e.g. 2.5.100)',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxtunnels: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(MxtunnelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdMxtunnels: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        anchor_mxtunnel_ids: z
          .array(z.uuid().meta({ examples: ['1e970fec-0a7a-4d73-a472-3ef3b6a456aa'] }))
          .meta({ description: 'list of anchor mxtunnels used for forming edge to edge tunnels' })
          .exactOptional(),
        auto_preemption: z
          .object({
            day_of_week: z
              .enum(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'])
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'whether auto preemption should happen' })
              .exactOptional(),
            time_of_day: z
              .string()
              .meta({
                description:
                  'any / HH:MM (24-hour format). Preemption will happen within 15 mins of this time',
              })
              .exactOptional(),
          })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        hello_interval: z
          .int()
          .min(1)
          .max(300)
          .nullable()
          .default(60)
          .meta({
            description:
              'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by `hello_retries`.',
          })
          .exactOptional(),
        hello_retries: z.int().min(2).max(30).nullable().default(7).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        ipsec: z
          .object({
            dns_servers: z.array(z.string()).nullable().exactOptional(),
            dns_suffix: z.array(z.string()).exactOptional(),
            enabled: z.boolean().exactOptional(),
            extra_routes: z
              .array(
                z.object({ dest: z.string().exactOptional(), next_hop: z.ipv4().exactOptional() }),
              )
              .exactOptional(),
            split_tunnel: z.boolean().exactOptional(),
            use_mxedge: z.boolean().exactOptional(),
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        mtu: z
          .int()
          .min(0)
          .max(1500)
          .default(0)
          .meta({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' })
          .exactOptional(),
        mxcluster_ids: z
          .array(z.uuid())
          .meta({ description: 'list of mxclusters to deploy this tunnel to' })
          .exactOptional(),
        name: z.string().nullable().exactOptional(),
        protocol: z.enum(['udp', 'ip']).default('udp').exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        vlan_ids: z
          .array(z.int())
          .meta({ description: 'list of vlan_ids that will be used' })
          .exactOptional(),
      }),
    )
    .output(MxtunnelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdMxtunnelsMxtunnelId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(MxtunnelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdMxtunnelsMxtunnelId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        anchor_mxtunnel_ids: z
          .array(z.uuid().meta({ examples: ['1e970fec-0a7a-4d73-a472-3ef3b6a456aa'] }))
          .meta({ description: 'list of anchor mxtunnels used for forming edge to edge tunnels' })
          .exactOptional(),
        auto_preemption: z
          .object({
            day_of_week: z
              .enum(['any', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'])
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'whether auto preemption should happen' })
              .exactOptional(),
            time_of_day: z
              .string()
              .meta({
                description:
                  'any / HH:MM (24-hour format). Preemption will happen within 15 mins of this time',
              })
              .exactOptional(),
          })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        hello_interval: z
          .int()
          .min(1)
          .max(300)
          .nullable()
          .default(60)
          .meta({
            description:
              'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by `hello_retries`.',
          })
          .exactOptional(),
        hello_retries: z.int().min(2).max(30).nullable().default(7).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        ipsec: z
          .object({
            dns_servers: z.array(z.string()).nullable().exactOptional(),
            dns_suffix: z.array(z.string()).exactOptional(),
            enabled: z.boolean().exactOptional(),
            extra_routes: z
              .array(
                z.object({ dest: z.string().exactOptional(), next_hop: z.ipv4().exactOptional() }),
              )
              .exactOptional(),
            split_tunnel: z.boolean().exactOptional(),
            use_mxedge: z.boolean().exactOptional(),
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        mtu: z
          .int()
          .min(0)
          .max(1500)
          .default(0)
          .meta({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' })
          .exactOptional(),
        mxcluster_ids: z
          .array(z.uuid())
          .meta({ description: 'list of mxclusters to deploy this tunnel to' })
          .exactOptional(),
        name: z.string().nullable().exactOptional(),
        protocol: z.enum(['udp', 'ip']).default('udp').exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        vlan_ids: z
          .array(z.int())
          .meta({ description: 'list of vlan_ids that will be used' })
          .exactOptional(),
      }),
    )
    .output(MxtunnelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdMxtunnelsMxtunnelId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNacrules: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(NacRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdNacrules: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        action: z.enum(['allow', 'block']),
        apply_tags: z
          .array(z.string())
          .meta({ description: 'all optional, this goes into Access-Accept' })
          .exactOptional(),
        created_time: z.int().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().default(true).meta({ description: 'enabled or not' }).exactOptional(),
        id: z.uuid().min(1).meta({ readOnly: true }).exactOptional(),
        matching: NacRuleMatchingSchema.exactOptional(),
        modified_time: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        not_matching: NacRuleMatchingSchema.exactOptional(),
        order: z
          .number()
          .meta({ description: 'the order of the rule, lower value implies higher priority' })
          .exactOptional(),
      }),
    )
    .output(NacRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNacrulesNacruleId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nacrule_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(NacRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdNacrulesNacruleId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nacrule_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        action: z.enum(['allow', 'block']),
        apply_tags: z
          .array(z.string())
          .meta({ description: 'all optional, this goes into Access-Accept' })
          .exactOptional(),
        created_time: z.int().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().default(true).meta({ description: 'enabled or not' }).exactOptional(),
        id: z.uuid().min(1).meta({ readOnly: true }).exactOptional(),
        matching: NacRuleMatchingSchema.exactOptional(),
        modified_time: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        not_matching: NacRuleMatchingSchema.exactOptional(),
        order: z
          .number()
          .meta({ description: 'the order of the rule, lower value implies higher priority' })
          .exactOptional(),
      }),
    )
    .output(NacRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdNacrulesNacruleId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nacrule_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNactags: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(NacTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdNactags: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        gbp_tag: z.int().meta({ description: 'if `type`==`gbp_tag`' }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        match: z
          .enum([
            'vendor',
            'idp_role',
            'cert_cn',
            'cert_sub',
            'cert_serial',
            'cert_issuer',
            'cert_san',
            'realm',
            'user_name',
            'ssid',
            'client_mac',
          ])
          .meta({ description: 'if `type`==`match`' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1),
        radius_group: z.string().meta({ description: 'if `type`==`radius_group`' }).exactOptional(),
        type: z.enum(['match', 'radius_group', 'vlan', 'gbp_tag']),
        values: z.array(z.string()).meta({ description: 'if `type`==`match`' }).exactOptional(),
        vlan: z.string().meta({ description: 'if `type`==`vlan`' }).exactOptional(),
      }),
    )
    .output(NacTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNactagsNactagId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nactag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(NacTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdNactagsNactagId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nactag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        gbp_tag: z.int().meta({ description: 'if `type`==`gbp_tag`' }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        match: z
          .enum([
            'vendor',
            'idp_role',
            'cert_cn',
            'cert_sub',
            'cert_serial',
            'cert_issuer',
            'cert_san',
            'realm',
            'user_name',
            'ssid',
            'client_mac',
          ])
          .meta({ description: 'if `type`==`match`' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1),
        radius_group: z.string().meta({ description: 'if `type`==`radius_group`' }).exactOptional(),
        type: z.enum(['match', 'radius_group', 'vlan', 'gbp_tag']),
        values: z.array(z.string()).meta({ description: 'if `type`==`match`' }).exactOptional(),
        vlan: z.string().meta({ description: 'if `type`==`vlan`' }).exactOptional(),
      }),
    )
    .output(NacTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdNactagsNactagId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nactag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNetworks: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(NetworkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdNetworks: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        disallow_mist_services: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disallow Mist Devices in the network' })
          .exactOptional(),
        gateway: z
          .ipv4()
          .meta({ examples: ['192.168.70.1'] })
          .exactOptional(),
        hosts: z
          .record(
            z.string(),
            z.object({
              external_ips: z
                .string()
                .meta({ examples: ['172.16.10.32-172.16.10.35'] })
                .exactOptional(),
              ips: z
                .string()
                .meta({ examples: ['192.168.70.32-192.168.70.35'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        internal_access: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
        internet_access: z
          .object({
            create_simple_service_policy: z.boolean().default(false).exactOptional(),
            destination_nat: z
              .record(
                z.string(),
                z.object({
                  internal_ip: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  port: z.string().exactOptional(),
                }),
              )
              .meta({
                description:
                  'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
              })
              .exactOptional(),
            enabled: z.boolean().exactOptional(),
            restricted: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'by default, all access is allowed, to only allow certain traffic, make `restricted`=`true` and define service_policies',
              })
              .exactOptional(),
            static_nat: z
              .record(
                z.string(),
                z.object({
                  internal_ip: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                }),
              )
              .meta({
                description:
                  'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
              })
              .exactOptional(),
          })
          .meta({ description: 'whether this network has direct internet access' })
          .exactOptional(),
        isolation: z
          .boolean()
          .meta({ description: 'whether to allow clients in the network to talk to each other' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
        subnet: z
          .string()
          .meta({ examples: ['192.168.70.0/24'] })
          .exactOptional(),
        tenants: z
          .record(z.string(), z.object({ addresses: z.string().exactOptional() }))
          .exactOptional(),
        vlan_id: z.int().exactOptional(),
        vpn_access: z
          .record(
            z.string(),
            z.object({
              allow_ping: z
                .boolean()
                .meta({ description: 'whether to allow ping from vpn into this routed network' })
                .exactOptional(),
              destination_nat: z
                .record(
                  z.string(),
                  z.object({
                    name: z.string().exactOptional(),
                    port: z.string().exactOptional(),
                    to: z.string().exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
                })
                .exactOptional(),
              nat_pool: z
                .string()
                .meta({
                  description:
                    'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
                })
                .exactOptional(),
              routed: z
                .boolean()
                .meta({ description: 'whether this network is routable' })
                .exactOptional(),
              source_nat: z
                .object({
                  exteral_ip: z
                    .string()
                    .meta({
                      description:
                        "when `nat_pool` is used with {{VARS}} in bigger deployments with lots of spokes for source_nat and static_nat to work, we need the summarized subnet to set up Hub's policy correctly",
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'if `routed`==`false` (usually at Spoke), but some hosts needs to be reachable from Hub',
                })
                .exactOptional(),
              static_nat: z
                .record(
                  z.string(),
                  z.object({ name: z.string().exactOptional(), to: z.string().exactOptional() }),
                )
                .meta({
                  description:
                    'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
                })
                .exactOptional(),
              summarized_nat_pool: z.string().exactOptional(),
            }),
          )
          .meta({ description: 'whether this network can be accessed from vpn' })
          .exactOptional(),
      }),
    )
    .output(NetworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNetworksNetworkId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        network_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(NetworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdNetworksNetworkId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        network_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        disallow_mist_services: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disallow Mist Devices in the network' })
          .exactOptional(),
        gateway: z
          .ipv4()
          .meta({ examples: ['192.168.70.1'] })
          .exactOptional(),
        hosts: z
          .record(
            z.string(),
            z.object({
              external_ips: z
                .string()
                .meta({ examples: ['172.16.10.32-172.16.10.35'] })
                .exactOptional(),
              ips: z
                .string()
                .meta({ examples: ['192.168.70.32-192.168.70.35'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        internal_access: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
        internet_access: z
          .object({
            create_simple_service_policy: z.boolean().default(false).exactOptional(),
            destination_nat: z
              .record(
                z.string(),
                z.object({
                  internal_ip: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  port: z.string().exactOptional(),
                }),
              )
              .meta({
                description:
                  'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
              })
              .exactOptional(),
            enabled: z.boolean().exactOptional(),
            restricted: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'by default, all access is allowed, to only allow certain traffic, make `restricted`=`true` and define service_policies',
              })
              .exactOptional(),
            static_nat: z
              .record(
                z.string(),
                z.object({
                  internal_ip: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                }),
              )
              .meta({
                description:
                  'The property key may be an IP Address (i.e. "172.16.0.1"), and IP Address and Port (i.e. "172.16.0.1:8443") or a CIDR (i.e. "172.16.0.12/20")',
              })
              .exactOptional(),
          })
          .meta({ description: 'whether this network has direct internet access' })
          .exactOptional(),
        isolation: z
          .boolean()
          .meta({ description: 'whether to allow clients in the network to talk to each other' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
        subnet: z
          .string()
          .meta({ examples: ['192.168.70.0/24'] })
          .exactOptional(),
        tenants: z
          .record(z.string(), z.object({ addresses: z.string().exactOptional() }))
          .exactOptional(),
        vlan_id: z.int().exactOptional(),
        vpn_access: z
          .record(
            z.string(),
            z.object({
              allow_ping: z
                .boolean()
                .meta({ description: 'whether to allow ping from vpn into this routed network' })
                .exactOptional(),
              destination_nat: z
                .record(
                  z.string(),
                  z.object({
                    name: z.string().exactOptional(),
                    port: z.string().exactOptional(),
                    to: z.string().exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
                })
                .exactOptional(),
              nat_pool: z
                .string()
                .meta({
                  description:
                    'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
                })
                .exactOptional(),
              routed: z
                .boolean()
                .meta({ description: 'whether this network is routable' })
                .exactOptional(),
              source_nat: z
                .object({
                  exteral_ip: z
                    .string()
                    .meta({
                      description:
                        "when `nat_pool` is used with {{VARS}} in bigger deployments with lots of spokes for source_nat and static_nat to work, we need the summarized subnet to set up Hub's policy correctly",
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'if `routed`==`false` (usually at Spoke), but some hosts needs to be reachable from Hub',
                })
                .exactOptional(),
              static_nat: z
                .record(
                  z.string(),
                  z.object({ name: z.string().exactOptional(), to: z.string().exactOptional() }),
                )
                .meta({
                  description:
                    'if `routed` = `false` (usually at Spoke), but some hosts needs to be reachable from Hub',
                })
                .exactOptional(),
              summarized_nat_pool: z.string().exactOptional(),
            }),
          )
          .meta({ description: 'whether this network can be accessed from vpn' })
          .exactOptional(),
      }),
    )
    .output(NetworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdNetworksNetworkId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        network_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNetworktemplates: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(NetworktemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdNetworktemplates: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        additional_config_cmds: z.array(z.string()).exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        dhcp_snooping: JunosDhcpSnoopingSchema.exactOptional(),
        dns_servers: z.array(z.string()).exactOptional(),
        dns_suffix: z.array(z.string()).exactOptional(),
        extra_routes: z
          .record(
            z.string(),
            z
              .object({ via: z.string().meta({ description: 'Next-hop address' }).exactOptional() })
              .meta({ description: 'Property key is the destination CIDR or network name' }),
          )
          .exactOptional(),
        group_tags: z.object({}).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mist_nac: z
          .object({ enabled: z.boolean().exactOptional(), network: z.string().exactOptional() })
          .meta({ description: 'enable mist_nac to use radsec' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
        networks: z
          .record(
            z.string(),
            z.object({
              subnet: z
                .string()
                .meta({ examples: ['192.168.1.0/24'] })
                .exactOptional(),
              vlan_id: z
                .int()
                .meta({ examples: [10] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The property key is network name' })
          .exactOptional(),
        ntp_servers: z.array(z.string()).exactOptional(),
        port_usages: z
          .looseObject({ dynamic: JunosPortUsagesDynamicSchema.exactOptional() })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['dynamic'].includes(key) || JunosPortUsagesSchema.safeParse(value).success,
            ),
          )
          .meta({ description: 'The property key is the port profile name' })
          .exactOptional(),
        radius_config: JunosRadiusConfigSchema.exactOptional(),
        remote_syslog: RemoteSyslogSchema.exactOptional(),
        snmp_config: JunosSnmpConfigSchema.exactOptional(),
        switch_matching: TemplateSwitchMatchingSchema.exactOptional(),
        switch_mgmt: z
          .object({
            config_revert: z.int().default(10).exactOptional(),
            protect_re: z
              .object({ enabled: z.boolean().default(false).exactOptional() })
              .exactOptional(),
            root_password: z.string().exactOptional(),
            tacacs: z
              .object({
                acct_servers: z
                  .array(
                    z.object({
                      host: z.string().exactOptional(),
                      port: z.string().exactOptional(),
                      secret: z.string().exactOptional(),
                      timeout: z.int().default(10).exactOptional(),
                    }),
                  )
                  .exactOptional(),
                enabled: z.boolean().exactOptional(),
                network: z.string().exactOptional(),
                tacplus_servers: z
                  .array(
                    z.object({
                      host: z.string().exactOptional(),
                      port: z.string().exactOptional(),
                      secret: z.string().exactOptional(),
                      timeout: z.int().default(10).exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        vrf_config: z
          .object({ enabled: z.boolean().default(false).exactOptional() })
          .exactOptional(),
        vrf_instances: z
          .record(
            z.string(),
            z.object({
              extra_routes: z
                .record(
                  z.string(),
                  z.object({
                    via: z.string().meta({ description: 'Next-hop address' }).exactOptional(),
                  }),
                )
                .meta({ description: 'Property key is the destination CIDR (e.g. "10.0.0.0/8")' })
                .exactOptional(),
              networks: z.array(z.string()).exactOptional(),
            }),
          )
          .meta({ description: 'Property key is the VRF name' })
          .exactOptional(),
      }),
    )
    .output(NetworktemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdNetworktemplatesNetworktemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        networktemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(NetworktemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdNetworktemplatesNetworktemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        networktemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        additional_config_cmds: z.array(z.string()).exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        dhcp_snooping: JunosDhcpSnoopingSchema.exactOptional(),
        dns_servers: z.array(z.string()).exactOptional(),
        dns_suffix: z.array(z.string()).exactOptional(),
        extra_routes: z
          .record(
            z.string(),
            z
              .object({ via: z.string().meta({ description: 'Next-hop address' }).exactOptional() })
              .meta({ description: 'Property key is the destination CIDR or network name' }),
          )
          .exactOptional(),
        group_tags: z.object({}).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mist_nac: z
          .object({ enabled: z.boolean().exactOptional(), network: z.string().exactOptional() })
          .meta({ description: 'enable mist_nac to use radsec' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
        networks: z
          .record(
            z.string(),
            z.object({
              subnet: z
                .string()
                .meta({ examples: ['192.168.1.0/24'] })
                .exactOptional(),
              vlan_id: z
                .int()
                .meta({ examples: [10] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The property key is network name' })
          .exactOptional(),
        ntp_servers: z.array(z.string()).exactOptional(),
        port_usages: z
          .looseObject({ dynamic: JunosPortUsagesDynamicSchema.exactOptional() })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['dynamic'].includes(key) || JunosPortUsagesSchema.safeParse(value).success,
            ),
          )
          .meta({ description: 'The property key is the port profile name' })
          .exactOptional(),
        radius_config: JunosRadiusConfigSchema.exactOptional(),
        remote_syslog: RemoteSyslogSchema.exactOptional(),
        snmp_config: JunosSnmpConfigSchema.exactOptional(),
        switch_matching: TemplateSwitchMatchingSchema.exactOptional(),
        switch_mgmt: z
          .object({
            config_revert: z.int().default(10).exactOptional(),
            protect_re: z
              .object({ enabled: z.boolean().default(false).exactOptional() })
              .exactOptional(),
            root_password: z.string().exactOptional(),
            tacacs: z
              .object({
                acct_servers: z
                  .array(
                    z.object({
                      host: z.string().exactOptional(),
                      port: z.string().exactOptional(),
                      secret: z.string().exactOptional(),
                      timeout: z.int().default(10).exactOptional(),
                    }),
                  )
                  .exactOptional(),
                enabled: z.boolean().exactOptional(),
                network: z.string().exactOptional(),
                tacplus_servers: z
                  .array(
                    z.object({
                      host: z.string().exactOptional(),
                      port: z.string().exactOptional(),
                      secret: z.string().exactOptional(),
                      timeout: z.int().default(10).exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        vrf_config: z
          .object({ enabled: z.boolean().default(false).exactOptional() })
          .exactOptional(),
        vrf_instances: z
          .record(
            z.string(),
            z.object({
              extra_routes: z
                .record(
                  z.string(),
                  z.object({
                    via: z.string().meta({ description: 'Next-hop address' }).exactOptional(),
                  }),
                )
                .meta({ description: 'Property key is the destination CIDR (e.g. "10.0.0.0/8")' })
                .exactOptional(),
              networks: z.array(z.string()).exactOptional(),
            }),
          )
          .meta({ description: 'Property key is the VRF name' })
          .exactOptional(),
      }),
    )
    .output(NetworktemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdNetworktemplatesNetworktemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        networktemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdOcdevicesOutboundSshCmd: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_id: z.string().exactOptional(),
      }),
    )
    .output(z.object({ cmd: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdOtherdevices: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vendor: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        model: z.string().exactOptional(),
        name: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
      }),
    )
    .output(z.array(DeviceOtherSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdOtherdevices: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z.string().exactOptional(),
        macs: z.array(z.string()).exactOptional(),
        site_id: z
          .string()
          .meta({ description: 'Either a site_id OR a device_mac must be provided' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdOtherdevicesDeviceMac: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(DeviceOtherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdOtherdevicesDeviceMac: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
        site_id: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdOtherdevicesDeviceMac: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdPmaDashboards: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z.array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdPskportals: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(PskPortalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdPskportals: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        auth: z
          .enum(['sso', 'sponsor'])
          .default('sso')
          .meta({ description: 'Note: `sponsor` not yet available' })
          .exactOptional(),
        bg_image_url: z.string().exactOptional(),
        cleanup_psk: z
          .boolean()
          .default(false)
          .meta({ description: 'used to cleanup exited psk when portal delete or ssid changed' })
          .exactOptional(),
        created_time: z.int().meta({ readOnly: true }).exactOptional(),
        expire_time: z.int().meta({ description: 'unit min' }).exactOptional(),
        expiry_notification_time: z
          .int()
          .meta({
            description:
              'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
          })
          .exactOptional(),
        hide_psks_created_by_other_admins: z
          .boolean()
          .default(false)
          .meta({ description: 'only if `type`==`admin`' })
          .exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        max_usage: z
          .int()
          .default(0)
          .meta({ description: '`max_usage`==`0` means unlimited' })
          .exactOptional(),
        modified_time: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        notify_expiry: z
          .boolean()
          .meta({
            description:
              'If set to true, reminder notification will be sent when psk is about to expire',
          })
          .exactOptional(),
        notify_on_create_or_edit: z.boolean().default(false).exactOptional(),
        passphrase_rules: z
          .object({
            alphaberts_enabled: z.boolean().default(true).exactOptional(),
            length: z.int().min(8).max(63).exactOptional(),
            max_length: z
              .int()
              .min(8)
              .max(63)
              .meta({
                description:
                  'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
              })
              .exactOptional(),
            min_length: z
              .int()
              .min(8)
              .max(63)
              .meta({
                description:
                  'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
              })
              .exactOptional(),
            numerics_enabled: z.boolean().default(true).exactOptional(),
            symbols: z
              .string()
              .meta({ examples: ['()[]{}_%@#&$'] })
              .exactOptional(),
            symbols_enabled: z.boolean().default(true).exactOptional(),
          })
          .exactOptional(),
        required_fields: z
          .array(z.string())
          .meta({ description: 'what information to ask for (email is required by default)' })
          .exactOptional(),
        role: z.string().exactOptional(),
        ssid: z.string().meta({ description: 'intended SSID' }),
        sso: z
          .object({
            allowed_roles: z
              .array(z.string())
              .meta({
                description:
                  '// allowed roles for accessing psk portal, if none, any role is permitted',
              })
              .exactOptional(),
            idp_cert: z.string().exactOptional(),
            idp_sign_algo: z.string().exactOptional(),
            idp_sso_url: z.string().exactOptional(),
            issuer: z.string().exactOptional(),
            nameid_format: z.string().exactOptional(),
            role_mapping: z
              .record(z.string(), z.string())
              .meta({
                description: 'Property key is the role name, property value is the SSO Attribute',
              })
              .exactOptional(),
            use_sso_role_for_psk_role: z
              .boolean()
              .meta({ description: 'if enabled, the `role` above will be ignored' })
              .exactOptional(),
          })
          .meta({ description: 'if `auth`==`sso`' })
          .exactOptional(),
        template_url: z.string().meta({ description: 'UI customization' }).exactOptional(),
        thumbnail_url: z.string().exactOptional(),
        type: z
          .enum(['byod', 'admin'])
          .meta({ description: 'for personal psk portal' })
          .exactOptional(),
        vlan_id: z.int().exactOptional(),
      }),
    )
    .output(PskPortalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdPskportalsPskportalId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        pskportal_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(PskPortalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdPskportalsPskportalId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        pskportal_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        auth: z
          .enum(['sso', 'sponsor'])
          .default('sso')
          .meta({ description: 'Note: `sponsor` not yet available' })
          .exactOptional(),
        bg_image_url: z.string().exactOptional(),
        cleanup_psk: z
          .boolean()
          .default(false)
          .meta({ description: 'used to cleanup exited psk when portal delete or ssid changed' })
          .exactOptional(),
        created_time: z.int().meta({ readOnly: true }).exactOptional(),
        expire_time: z.int().meta({ description: 'unit min' }).exactOptional(),
        expiry_notification_time: z
          .int()
          .meta({
            description:
              'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
          })
          .exactOptional(),
        hide_psks_created_by_other_admins: z
          .boolean()
          .default(false)
          .meta({ description: 'only if `type`==`admin`' })
          .exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        max_usage: z
          .int()
          .default(0)
          .meta({ description: '`max_usage`==`0` means unlimited' })
          .exactOptional(),
        modified_time: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        notify_expiry: z
          .boolean()
          .meta({
            description:
              'If set to true, reminder notification will be sent when psk is about to expire',
          })
          .exactOptional(),
        notify_on_create_or_edit: z.boolean().default(false).exactOptional(),
        passphrase_rules: z
          .object({
            alphaberts_enabled: z.boolean().default(true).exactOptional(),
            length: z.int().min(8).max(63).exactOptional(),
            max_length: z
              .int()
              .min(8)
              .max(63)
              .meta({
                description:
                  'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
              })
              .exactOptional(),
            min_length: z
              .int()
              .min(8)
              .max(63)
              .meta({
                description:
                  'for valid `max_length` and `min_length`, passphrase size is set randomly from that range.\n- if `max_length` and/or `min_length` are invalid, passphrase size is equal to `length` parameter\n- if `length` is not set or is invalid, default passphrase size is 8.\nvalid `max_length`, `min_length`, `length` should be an integer between 8 to 63. Also, `max_length` > `min_length`',
              })
              .exactOptional(),
            numerics_enabled: z.boolean().default(true).exactOptional(),
            symbols: z
              .string()
              .meta({ examples: ['()[]{}_%@#&$'] })
              .exactOptional(),
            symbols_enabled: z.boolean().default(true).exactOptional(),
          })
          .exactOptional(),
        required_fields: z
          .array(z.string())
          .meta({ description: 'what information to ask for (email is required by default)' })
          .exactOptional(),
        role: z.string().exactOptional(),
        ssid: z.string().meta({ description: 'intended SSID' }),
        sso: z
          .object({
            allowed_roles: z
              .array(z.string())
              .meta({
                description:
                  '// allowed roles for accessing psk portal, if none, any role is permitted',
              })
              .exactOptional(),
            idp_cert: z.string().exactOptional(),
            idp_sign_algo: z.string().exactOptional(),
            idp_sso_url: z.string().exactOptional(),
            issuer: z.string().exactOptional(),
            nameid_format: z.string().exactOptional(),
            role_mapping: z
              .record(z.string(), z.string())
              .meta({
                description: 'Property key is the role name, property value is the SSO Attribute',
              })
              .exactOptional(),
            use_sso_role_for_psk_role: z
              .boolean()
              .meta({ description: 'if enabled, the `role` above will be ignored' })
              .exactOptional(),
          })
          .meta({ description: 'if `auth`==`sso`' })
          .exactOptional(),
        template_url: z.string().meta({ description: 'UI customization' }).exactOptional(),
        thumbnail_url: z.string().exactOptional(),
        type: z
          .enum(['byod', 'admin'])
          .meta({ description: 'for personal psk portal' })
          .exactOptional(),
        vlan_id: z.int().exactOptional(),
      }),
    )
    .output(PskPortalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdPskportalsPskportalId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        pskportal_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdPsks: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        name: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        role: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
      }),
    )
    .output(z.array(PskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdPsks: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: z.array(PskSchema),
      }),
    )
    .output(z.array(PskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdPsks: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upsert: z.boolean().exactOptional(),
        admin_sso_id: z
          .string()
          .meta({ description: 'sso id for psk created from psk portal', readOnly: true })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        email: z
          .string()
          .meta({ description: 'email to send psk expiring notifications to' })
          .exactOptional(),
        expire_time: z
          .int()
          .nullable()
          .default(null)
          .meta({
            description:
              'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
            examples: [1614990263],
          })
          .exactOptional(),
        expiry_notification_time: z
          .int()
          .meta({
            description:
              'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mac: z
          .string()
          .meta({
            description:
              'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
          })
          .exactOptional(),
        max_usage: z
          .int()
          .default(0)
          .meta({
            description:
              'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        note: z.string().exactOptional(),
        notify_expiry: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, reminder notification will be sent when psk is about to expire',
          })
          .exactOptional(),
        notify_on_create_or_edit: z
          .boolean()
          .meta({
            description: 'If set to true, notification will be sent when psk is created or edited',
          })
          .exactOptional(),
        old_passphrase: z
          .string()
          .meta({ description: 'previous passphrase of the PSK if it has been rotated' })
          .exactOptional(),
        passphrase: z
          .string()
          .min(8)
          .max(64)
          .meta({ description: 'passphrase of the PSK (8-63 character or 64 in hex)' }),
        role: z.string().min(0).max(32).exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        ssid: z.string().meta({ description: 'SSID this PSK should be applicable to' }),
        usage: z.enum(['multi', 'single']).default('multi').exactOptional(),
        vlan_id: z.int().meta({ description: 'VLAN for this PSK key' }).exactOptional(),
      }),
    )
    .output(PskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdPsksImport: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: z
          .array(PskSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: '' }),
      }),
    )
    .output(z.array(PskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdPsksPskId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(PskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdPsksPskId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_sso_id: z
          .string()
          .meta({ description: 'sso id for psk created from psk portal', readOnly: true })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        email: z
          .string()
          .meta({ description: 'email to send psk expiring notifications to' })
          .exactOptional(),
        expire_time: z
          .int()
          .nullable()
          .default(null)
          .meta({
            description:
              'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
            examples: [1614990263],
          })
          .exactOptional(),
        expiry_notification_time: z
          .int()
          .meta({
            description:
              'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mac: z
          .string()
          .meta({
            description:
              'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
          })
          .exactOptional(),
        max_usage: z
          .int()
          .default(0)
          .meta({
            description:
              'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        note: z.string().exactOptional(),
        notify_expiry: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, reminder notification will be sent when psk is about to expire',
          })
          .exactOptional(),
        notify_on_create_or_edit: z
          .boolean()
          .meta({
            description: 'If set to true, notification will be sent when psk is created or edited',
          })
          .exactOptional(),
        old_passphrase: z
          .string()
          .meta({ description: 'previous passphrase of the PSK if it has been rotated' })
          .exactOptional(),
        passphrase: z
          .string()
          .min(8)
          .max(64)
          .meta({ description: 'passphrase of the PSK (8-63 character or 64 in hex)' }),
        role: z.string().min(0).max(32).exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        ssid: z.string().meta({ description: 'SSID this PSK should be applicable to' }),
        usage: z.enum(['multi', 'single']).default('multi').exactOptional(),
        vlan_id: z.int().meta({ description: 'VLAN for this PSK key' }).exactOptional(),
      }),
    )
    .output(PskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdPsksPskId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdPsksPskIdDeleteOldPassphrase: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(PskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdRftemplates: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(RftemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdRftemplates: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ant_gain_24: z.int().exactOptional(),
        ant_gain_5: z.int().exactOptional(),
        band_24: ApRadioBandSchema.exactOptional(),
        band_24_usage: z
          .enum(['24', '5', 'auto'])
          .default('24')
          .meta({
            description:
              'If `band_24_usage`==`5`, by default, `band_5` properties is used, if specific channel/bandwidth/power/... If desired, use `band_5_on_24_radio`',
          })
          .exactOptional(),
        band_5: ApRadioBandSchema.exactOptional(),
        band_5_on_24_radio: ApRadioBandSchema.exactOptional(),
        country_code: z
          .string()
          .meta({
            description:
              'optional, country code to use. If specified, this gets applied to all sites using the RF Template',
          })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        model_specific: z
          .record(
            z.string(),
            z.object({
              band_24: ApRadioBandSchema.exactOptional(),
              band_5: ApRadioBandSchema.exactOptional(),
            }),
          )
          .meta({
            description:
              'overwrites for a specific model. If a band is specified, it will shadow the default. The property key is the model name (e.g. "AP63")',
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name of the RF template' }),
        scanning_enabled: z
          .boolean()
          .meta({ description: 'whether scanning radio is enabled' })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RftemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdRftemplatesRftemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rftemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(RftemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdRftemplatesRftemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rftemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ant_gain_24: z.int().exactOptional(),
        ant_gain_5: z.int().exactOptional(),
        band_24: ApRadioBandSchema.exactOptional(),
        band_24_usage: z
          .enum(['24', '5', 'auto'])
          .default('24')
          .meta({
            description:
              'If `band_24_usage`==`5`, by default, `band_5` properties is used, if specific channel/bandwidth/power/... If desired, use `band_5_on_24_radio`',
          })
          .exactOptional(),
        band_5: ApRadioBandSchema.exactOptional(),
        band_5_on_24_radio: ApRadioBandSchema.exactOptional(),
        country_code: z
          .string()
          .meta({
            description:
              'optional, country code to use. If specified, this gets applied to all sites using the RF Template',
          })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        model_specific: z
          .record(
            z.string(),
            z.object({
              band_24: ApRadioBandSchema.exactOptional(),
              band_5: ApRadioBandSchema.exactOptional(),
            }),
          )
          .meta({
            description:
              'overwrites for a specific model. If a band is specified, it will shadow the default. The property key is the model name (e.g. "AP63")',
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name of the RF template' }),
        scanning_enabled: z
          .boolean()
          .meta({ description: 'whether scanning radio is enabled' })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RftemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdRftemplatesRftemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rftemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSdkclientsSdkclientId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkclient_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        name: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSdkinvites: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(SdkinviteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSdkinvites: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().default(true).exactOptional(),
        expire_time: z.int().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name, will show up in mobile' }),
        quota: z
          .int()
          .meta({ description: 'number of time this invite can be used' })
          .exactOptional(),
        quota_limited: z
          .boolean()
          .default(false)
          .meta({ description: 'whether quota limiting is enabled' })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SdkinviteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSdkinvitesSdkinviteId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(SdkinviteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSdkinvitesSdkinviteId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().default(true).exactOptional(),
        expire_time: z.int().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name, will show up in mobile' }),
        quota: z
          .int()
          .meta({ description: 'number of time this invite can be used' })
          .exactOptional(),
        quota_limited: z
          .boolean()
          .default(false)
          .meta({ description: 'whether quota limiting is enabled' })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SdkinviteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSdkinvitesSdkinviteId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSdkinvitesSdkinviteIdEmail: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        email: z.email(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSdkinvitesSdkinviteIdQrcode: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.file().meta({ description: 'File' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSdkinvitesSdkinviteIdSms: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkinvite_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        number: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSdktemplates: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(SdktemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSdktemplates: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        bg_image: z.string().exactOptional(),
        btn_flr_bgcolor: z.string().exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        default: z
          .boolean()
          .meta({
            description: 'whether this is the default template when there are multiple templates',
          })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        header_txt: z.string().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name for identification purpose' }),
        search_txtcolor: z.string().exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        welcome_msg: z.string().exactOptional(),
      }),
    )
    .output(SdktemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSdktemplatesSdktemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdktemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(SdktemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSdktemplatesSdktemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdktemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        bg_image: z.string().exactOptional(),
        btn_flr_bgcolor: z.string().exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        default: z
          .boolean()
          .meta({
            description: 'whether this is the default template when there are multiple templates',
          })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        header_txt: z.string().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name for identification purpose' }),
        search_txtcolor: z.string().exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        welcome_msg: z.string().exactOptional(),
      }),
    )
    .output(SdktemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSdktemplatesSdktemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdktemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSecpolicies: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(SecpolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSecpolicies: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        wlans: z
          .array(WlanSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(SecpolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSecpoliciesSecpolicyId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        secpolicy_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(SecpolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSecpoliciesSecpolicyId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        secpolicy_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        wlans: z
          .array(WlanSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(SecpolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSecpoliciesSecpolicyId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        secpolicy_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdServicepolicies: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(ServicePolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdServicepolicies: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        action: z.enum(['allow', 'deny']).default('allow'),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        services: z.array(z.string()),
        tenants: z.array(z.string()),
      }),
    )
    .output(ServicePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdServicepoliciesServicepolicyId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        servicepolicy_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(ServicePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdServicepoliciesServicepolicyId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        servicepolicy_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        action: z.enum(['allow', 'deny']).default('allow'),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        services: z.array(z.string()),
        tenants: z.array(z.string()),
      }),
    )
    .output(ServicePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdServicepoliciesServicepolicyId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        servicepolicy_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdServices: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdServices: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        addresses: z
          .array(z.string())
          .meta({
            description:
              'if `type`==`custom`, the subnets where the service resides (if more specific is required)',
          })
          .exactOptional(),
        app_caetgories: z
          .array(z.string())
          .meta({
            description:
              'list of application categories are available through /api/v1/const/app_categories',
          })
          .exactOptional(),
        apps: z
          .array(z.string())
          .meta({
            description:
              'when `type`==`app`, comes from `/api/v1/const/apps`\nwhen `type`==`app_categories`, comes from `/api/v1/const/app_categories`',
          })
          .exactOptional(),
        created_time: z.int().meta({ readOnly: true }).exactOptional(),
        description: z.string().exactOptional(),
        dscp: z.int().meta({ description: 'when `traffic_type`==`custom`' }).exactOptional(),
        failover_policy: z
          .enum(['revertable', 'non-revertable'])
          .default('revertable')
          .exactOptional(),
        hostnames: z.array(z.string()).meta({ description: 'if `type`==`custom`' }).exactOptional(),
        id: z.uuid().exactOptional(),
        max_jitter: z
          .int()
          .meta({ description: 'when `traffic_type`==`custom`, for uplink selection' })
          .exactOptional(),
        max_latency: z
          .string()
          .meta({ description: 'when `traffic_type`==`custom`, for uplink selection' })
          .exactOptional(),
        max_loss: z
          .int()
          .meta({ description: 'when `traffic_type`==`custom`, for uplink selection' })
          .exactOptional(),
        modified_time: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
        sle_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to enable measure SLE' })
          .exactOptional(),
        specs: z
          .array(
            z.object({
              port_range: z.int().exactOptional(),
              protocol: z
                .string()
                .default('any')
                .meta({
                  description:
                    '`https`/ `tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`.\n`protocol_number` is between 1-254',
                })
                .exactOptional(),
            }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'when `type`==`addresses` or `type`==`hostnames`' })
          .exactOptional(),
        traffic_class: z
          .enum(['best_effort', 'high', 'medium', 'low'])
          .default('best_effort')
          .meta({ description: 'when `traffic_type`==`custom`' })
          .exactOptional(),
        traffic_type: z
          .string()
          .default('data_best_effort')
          .meta({
            description:
              "values from `/api/v1/consts/traffic_types`\n* when `type`==`apps`, we'll choose traffic_type automatically\n* when `type`==`addresses` or `type`==`hostnames`, you can provide your own settings (optional)",
          })
          .exactOptional(),
        type: z.enum(['app', 'app_categories', 'custom']).default('custom').exactOptional(),
        vpn_name: z.enum(['addresses', 'apps', 'local', 'hostname']).exactOptional(),
      }),
    )
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdServicesServiceId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        service_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdServicesServiceId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        service_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        addresses: z
          .array(z.string())
          .meta({
            description:
              'if `type`==`custom`, the subnets where the service resides (if more specific is required)',
          })
          .exactOptional(),
        app_caetgories: z
          .array(z.string())
          .meta({
            description:
              'list of application categories are available through /api/v1/const/app_categories',
          })
          .exactOptional(),
        apps: z
          .array(z.string())
          .meta({
            description:
              'when `type`==`app`, comes from `/api/v1/const/apps`\nwhen `type`==`app_categories`, comes from `/api/v1/const/app_categories`',
          })
          .exactOptional(),
        created_time: z.int().meta({ readOnly: true }).exactOptional(),
        description: z.string().exactOptional(),
        dscp: z.int().meta({ description: 'when `traffic_type`==`custom`' }).exactOptional(),
        failover_policy: z
          .enum(['revertable', 'non-revertable'])
          .default('revertable')
          .exactOptional(),
        hostnames: z.array(z.string()).meta({ description: 'if `type`==`custom`' }).exactOptional(),
        id: z.uuid().exactOptional(),
        max_jitter: z
          .int()
          .meta({ description: 'when `traffic_type`==`custom`, for uplink selection' })
          .exactOptional(),
        max_latency: z
          .string()
          .meta({ description: 'when `traffic_type`==`custom`, for uplink selection' })
          .exactOptional(),
        max_loss: z
          .int()
          .meta({ description: 'when `traffic_type`==`custom`, for uplink selection' })
          .exactOptional(),
        modified_time: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
        sle_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to enable measure SLE' })
          .exactOptional(),
        specs: z
          .array(
            z.object({
              port_range: z.int().exactOptional(),
              protocol: z
                .string()
                .default('any')
                .meta({
                  description:
                    '`https`/ `tcp` / `udp` / `icmp` / `gre` / `any` / `:protocol_number`.\n`protocol_number` is between 1-254',
                })
                .exactOptional(),
            }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'when `type`==`addresses` or `type`==`hostnames`' })
          .exactOptional(),
        traffic_class: z
          .enum(['best_effort', 'high', 'medium', 'low'])
          .default('best_effort')
          .meta({ description: 'when `traffic_type`==`custom`' })
          .exactOptional(),
        traffic_type: z
          .string()
          .default('data_best_effort')
          .meta({
            description:
              "values from `/api/v1/consts/traffic_types`\n* when `type`==`apps`, we'll choose traffic_type automatically\n* when `type`==`addresses` or `type`==`hostnames`, you can provide your own settings (optional)",
          })
          .exactOptional(),
        type: z.enum(['app', 'app_categories', 'custom']).default('custom').exactOptional(),
        vpn_name: z.enum(['addresses', 'apps', 'local', 'hostname']).exactOptional(),
      }),
    )
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdServicesServiceId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        service_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSetting: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(OrgSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSetting: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        auto_device_naming: z
          .object({
            enable: z.boolean().exactOptional(),
            rules: z.array(OrgAutoRulesSchema).nullable().exactOptional(),
          })
          .exactOptional(),
        auto_deviceprofile_assignment: z
          .object({
            enable: z.boolean().exactOptional(),
            rules: z.array(OrgAutoRulesSchema).nullable().exactOptional(),
          })
          .exactOptional(),
        auto_site_assignment: z
          .object({
            enable: z.boolean().exactOptional(),
            rules: z.array(OrgAutoRulesSchema).nullable().exactOptional(),
          })
          .exactOptional(),
        blacklist_url: z
          .string()
          .meta({ examples: ['https://papi.s3.amazonaws.com/blacklist/xxx...'], readOnly: true })
          .exactOptional(),
        cacerts: z
          .array(
            z
              .string()
              .meta({
                examples: [
                  '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
                ],
              }),
          )
          .meta({ description: 'list of PEM-encoded ca certs' })
          .exactOptional(),
        celona: z
          .object({
            api_key: z
              .string()
              .meta({ examples: ['$2a$04$OkaLCoJn6rDjR8ha.oduQVDST3.kJNIrte'] })
              .exactOptional(),
            api_prefix: z
              .string()
              .meta({ examples: ['cc3273fcb016470e'] })
              .exactOptional(),
          })
          .exactOptional(),
        cloudshark: z
          .object({
            apitoken: z
              .string()
              .meta({ examples: ['accbd6f10c6d05c3'] })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description: 'if using CS Enteprise',
                examples: ['https://cloudshark.hosted.domain'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        cradlepoint: z
          .object({
            cp_api_id: z
              .string()
              .meta({ examples: ['84446d61-2206-4ea5-855a-0043f980be54'] })
              .exactOptional(),
            cp_api_key: z
              .string()
              .meta({ examples: ['79c329da9893e34099c7d8ad5cb9c941'] })
              .exactOptional(),
            ecm_api_id: z
              .string()
              .meta({ examples: ['73446d61-2206-4ea5-855a-0043f980be62'] })
              .exactOptional(),
            ecm_api_key: z
              .string()
              .meta({ examples: ['68b329da9893e34099c7d8ad5cb9c940'] })
              .exactOptional(),
          })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        device_cert: z
          .object({
            cert: z
              .string()
              .meta({
                examples: [
                  '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
                ],
              })
              .exactOptional(),
            key: z
              .string()
              .meta({ examples: ['-----BEGIN PRI...'] })
              .exactOptional(),
          })
          .meta({ description: 'common device cert, optional' })
          .exactOptional(),
        device_updown_threshold: z
          .int()
          .min(0)
          .max(30)
          .default(0)
          .meta({
            description:
              'enable threshold-based device down delivery via \n1) device-updowns webhooks topic, \n2) Mist Alert Framework; e.g. send AP/SW/GW down event only if AP/SW/GW Up is not seen within the threshold in minutes; 0 - 240, default is 0 (trigger immediate)',
          })
          .exactOptional(),
        disable_pcap: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to disallow Mist to analyze pcap files (this is required for marvis pcap)',
          })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        gateway_mgmt: z
          .object({
            app_probing: z
              .object({
                apps: z
                  .array(z.string())
                  .meta({ description: 'app-keys from /api/v1/const/applications' })
                  .exactOptional(),
              })
              .exactOptional(),
            app_usage: z.boolean().exactOptional(),
            tacacs: TacacsSchema.exactOptional(),
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        installer: z
          .object({
            allow_all_devices: z.boolean().exactOptional(),
            allow_all_sites: z.boolean().exactOptional(),
            extra_site_ids: z
              .array(z.uuid().meta({ examples: ['4ac1dcf4-9d8b-7211-65c4-057819f0862b'] }))
              .exactOptional(),
            grace_period: z.number().exactOptional(),
          })
          .exactOptional(),
        juniper: z
          .object({
            accounts: z
              .array(
                z.object({
                  linked_by: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            customer_name: z.string().exactOptional(),
            linked: z.boolean().exactOptional(),
          })
          .exactOptional(),
        mgmt: z
          .object({
            mxtunnel_ids: z
              .array(z.uuid().meta({ examples: ['08cd7499-5841-51c8-e663-fb16b6f3b45e'] }))
              .meta({ description: 'list of Mist Tunnels' })
              .exactOptional(),
            use_mxtunnel: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'whether to use Mist Tunnel for mgmt connectivity,  this takes precedence over use_wxtunnel',
              })
              .exactOptional(),
            use_wxtunnel: z
              .boolean()
              .default(false)
              .meta({ description: 'whether to use wxtunnel for mgmt connectivity' })
              .exactOptional(),
          })
          .meta({ description: 'management-related properties' })
          .exactOptional(),
        mist_nac: z
          .object({
            cacerts: z
              .string()
              .meta({
                description: 'the CA certs we use to verify client certs',
                examples: [
                  '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
                ],
              })
              .exactOptional(),
            default_idp_id: z
              .string()
              .meta({
                description:
                  'use this IDP when no explicit realm present in the incoming username/CN OR when no IDP is explicitly mapped to the incoming realm.',
              })
              .exactOptional(),
            idps: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['4c441a74-d0de-32c4-78a7-a05e00d080ae'], readOnly: true })
                    .exactOptional(),
                  realm: z
                    .array(z.string().meta({ examples: ['abc'] }))
                    .meta({
                      description:
                        'which realm should trigger this IDP.\nwe extract user realm from\n1. Username-AVP (`mist.com` from john@mist.com)\n2. Cert CN ',
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            server_cert: z
              .object({
                cert: z
                  .string()
                  .meta({
                    examples: [
                      '-----BEGIN CERTIFICATE-----\\nMIIFZjCCA06gAwIBAgIIP61/1qm/uDowDQYJKoZIhvcNAQELBQE\\n-----END CERTIFICATE-----',
                    ],
                  })
                  .exactOptional(),
                key: z
                  .string()
                  .meta({ examples: ['-----BEGIN PRI...'] })
                  .exactOptional(),
              })
              .meta({ description: 'radius server cert to be presented in EAP TLS' })
              .exactOptional(),
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mxedge_mgmt: MxedgeMgmtSchema.exactOptional(),
        password_policy: z
          .object({
            enabled: z
              .boolean()
              .default(false)
              .meta({ description: 'whether the policy is enabled' })
              .exactOptional(),
            freshness: z
              .int()
              .meta({ description: 'days, required if password policy is enabled', examples: [60] })
              .exactOptional(),
            min_length: z
              .int()
              .default(8)
              .meta({ description: 'required password length' })
              .exactOptional(),
            requires_special_char: z
              .boolean()
              .default(false)
              .meta({ description: 'whether to require special character' })
              .exactOptional(),
            requires_two_factor_auth: z
              .boolean()
              .default(false)
              .meta({ description: 'whether to require two-factor auth' })
              .exactOptional(),
          })
          .meta({ description: 'password policy' })
          .exactOptional(),
        pcap: z
          .object({
            bucket: z
              .string()
              .meta({ examples: ['myorg-pcap'] })
              .exactOptional(),
            max_pkt_len: z
              .int()
              .max(128)
              .default(128)
              .meta({
                description: 'max_len of non-management packets to capture',
                examples: [128],
              })
              .exactOptional(),
          })
          .exactOptional(),
        pcap_bucket_verified: z.boolean().exactOptional(),
        remote_syslog: RemoteSyslogSchema.exactOptional(),
        security: z
          .object({
            disable_local_ssh: z
              .boolean()
              .meta({
                description:
                  'whether to disable local SSH (by default, local SSH is enabled with allow_mist in Org is enabled',
              })
              .exactOptional(),
            fips_zeroize_password: z
              .string()
              .meta({
                description: 'password required to zeroize devices (FIPS) on site level',
                examples: ['NUKETHESITE'],
              })
              .exactOptional(),
            limit_ssh_access: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'whether to allow certain SSH keys to SSH into the AP (see Site:Setting)',
              })
              .exactOptional(),
          })
          .exactOptional(),
        simple_alert: SimpleAlertSchema.exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        switch_mgmt: z
          .object({
            ap_affinity_threshold: z
              .int()
              .default(12)
              .meta({
                description:
                  'If the field is set in both site/setting and org/setting, the value from site/setting will be used.',
                examples: [10],
              })
              .exactOptional(),
          })
          .exactOptional(),
        tags: z.array(z.string()).meta({ description: 'list of tags' }).exactOptional(),
        ui_idle_timeout: z
          .int()
          .min(0)
          .max(480)
          .default(0)
          .meta({
            description:
              'automatically logout the user when UI session is inactive. `0` means disabled',
            examples: [10],
          })
          .exactOptional(),
        vpn_options: z
          .object({ as_base: z.int().min(1).max(4294967295).exactOptional() })
          .exactOptional(),
      }),
    )
    .output(OrgSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSettingBlacklist: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        macs: z.array(z.string()),
      }),
    )
    .output(z.object({ macs: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSettingBlacklist: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSettingCradlepointSetup: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        cp_api_id: z
          .string()
          .meta({ examples: ['84446d61-2206-4ea5-855a-0043f980be54'] })
          .exactOptional(),
        cp_api_key: z
          .string()
          .meta({ examples: ['79c329da9893e34099c7d8ad5cb9c941'] })
          .exactOptional(),
        ecm_api_id: z
          .string()
          .meta({ examples: ['73446d61-2206-4ea5-855a-0043f980be62'] })
          .exactOptional(),
        ecm_api_key: z
          .string()
          .meta({ examples: ['68b329da9893e34099c7d8ad5cb9c9405'] })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSettingCradlepointSync: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSettingJuniperLinkAccounts: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        password: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        account: z
          .object({ linked_by: z.string().exactOptional(), name: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSettingJuniperLinkedAccount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        account_name: z.string().meta({ examples: ['ABC Corp'] }),
        linked_by: z
          .string()
          .meta({
            description: 'required only if there are duplicate account_names',
            examples: ['John Smith (john@abccorp.com)'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSettingPcapBucketSetup: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        bucket: z.string(),
      }),
    )
    .output(z.object({ bucket: z.string().exactOptional(), detail: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSettingPcapBucketVerify: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        bucket: z.string(),
        verify_token: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSettingZscalerSetup: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        cloud_name: z.string().exactOptional(),
        partner_key: z.string().exactOptional(),
        password: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSettingAppNameLink: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: z.string(),
        forward: z.string().exactOptional(),
      }),
    )
    .output(OauthAppStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSettingAppNameLink: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSettingAppNameLinkAccounts: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: z.string(),
        forward: z.string().exactOptional(),
      }),
    )
    .output(OauthAppStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSettingAppNameLinkAccounts: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        app_name: z.string(),
        account_id: z.string().meta({ description: 'Linked app(zoom/teams) account id' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSitegroups: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(SitegroupSchema)
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSitegroups: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        site_ids: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(SitegroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSitegroupsSitegroupId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitegroup_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(SitegroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSitegroupsSitegroupId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitegroup_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        id: z.uuid(),
        name: z.string(),
      }),
    )
    .output(SitegroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSitegroupsSitegroupId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitegroup_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSites: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        limit: z.int().min(0).default(100).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(z.array(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSites: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        '': z.uuid().meta({ description: 'Site Template ID' }).exactOptional(),
        address: z
          .string()
          .meta({
            description: 'full address of the site',
            examples: ['1601 S. Deanza Blvd., Cupertino, CA, 95014'],
          })
          .exactOptional(),
        alarmtemplate_id: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
            examples: ['684dfc5c-fe77-2290-eb1d-ef3d677fe168'],
          })
          .exactOptional(),
        aptemplate_id: z
          .string()
          .meta({
            description: 'AP Template ID, used by APs',
            examples: ['16bdf952-ade2-4491-80b0-85ce506c760b'],
          })
          .exactOptional(),
        country_code: z
          .string()
          .meta({
            description: 'country code for the site (for AP config generation), in two-character',
            examples: ['US'],
          })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        gatewaytemplate_id: z
          .uuid()
          .nullable()
          .meta({
            description: 'Gateway Template ID, used by gateways',
            examples: ['6f9b2e75-9b2f-b5ae-81e3-e14c76f1a90f'],
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        latlng: z
          .object({
            lat: z
              .number()
              .meta({ description: 'latitude', examples: [37.295833] })
              .exactOptional(),
            lng: z
              .number()
              .meta({ description: 'longitude', examples: [-122.032946] })
              .exactOptional(),
          })
          .meta({ description: 'site location' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ examples: ['Mist Office'] }),
        networktemplate_id: z
          .uuid()
          .nullable()
          .meta({
            description: 'Network Template ID, this takes precedence over Site Settings',
            examples: ['12ae9bd2-e0ab-107b-72e8-a7a005565ec2'],
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({ description: 'optional, any notes about the site' })
          .exactOptional(),
        rftemplate_id: z
          .uuid()
          .nullable()
          .meta({
            description: 'RF Template ID, this takes precedence over Site Settings',
            examples: ['bb8a9017-1e36-5d6c-6f2b-551abe8a76a2'],
          })
          .exactOptional(),
        secpolicy_id: z
          .uuid()
          .nullable()
          .meta({ description: 'SecPolicy ID', examples: ['3bcd0beb-5d0a-4cbd-92c1-14aea91e98ef'] })
          .exactOptional(),
        sitegroup_ids: z
          .array(z.uuid())
          .meta({ description: 'sitegroups this site belongs to' })
          .exactOptional(),
        timezone: z
          .string()
          .meta({ description: 'Timezone the site is at', examples: ['America/Los_Angeles'] })
          .exactOptional(),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSitesCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum([
            'analytic_enabled',
            'app_waking',
            'asset_enabled',
            'auto_upgrade_enabled',
            'auto_upgrade_version',
            'country_code',
            'honeypot_enabled',
            'id',
            'locate_unconnected',
            'mesh_enabled',
            'name',
            'rogue_enabled',
            'remote_syslog_enabled',
            'rtsa_enabled',
            'vna_enabled',
            'wifi_enabled',
          ])
          .default('id')
          .exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSitesSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        analytic_enabled: z.boolean().exactOptional(),
        app_waking: z.boolean().exactOptional(),
        asset_enabled: z.boolean().exactOptional(),
        auto_upgrade_enabled: z.boolean().exactOptional(),
        auto_upgrade_version: z.string().exactOptional(),
        country_code: z.string().exactOptional(),
        honeypot_enabled: z.boolean().exactOptional(),
        id: z.string().exactOptional(),
        locate_unconnected: z.boolean().exactOptional(),
        mesh_enabled: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        rogue_enabled: z.boolean().exactOptional(),
        remote_syslog_enabled: z.boolean().exactOptional(),
        rtsa_enabled: z.boolean().exactOptional(),
        vna_enabled: z.boolean().exactOptional(),
        wifi_enabled: z.boolean().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          end: z.int(),
          limit: z.int(),
          next: z.string().exactOptional(),
          results: z
            .array(
              z.object({
                auto_upgrade_enabled: z.boolean(),
                auto_upgrade_version: z.string().meta({ readOnly: true }),
                country_code: z.string().nullable().meta({ readOnly: true }),
                honeypot_enabled: z.boolean(),
                id: z.uuid().meta({ readOnly: true }),
                name: z.string().meta({ readOnly: true }),
                org_id: z.uuid().meta({ readOnly: true }),
                site_id: z.uuid().meta({ readOnly: true }),
                timestamp: z.number().meta({ readOnly: true }),
                timezone: z.string().meta({ readOnly: true }),
                vna_enabled: z.boolean(),
                wifi_enabled: z.boolean(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          start: z.int(),
          total: z.int(),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSitesSiteNameMapsImport: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_name: z.string(),
      }),
    )
    .output(
      z.object({
        aps: z
          .array(
            z.object({
              action: z.enum([
                'placed',
                'assigned-placed',
                'named-placed',
                'assigned-named-placed',
                'ignored',
              ]),
              floorplan_id: z.uuid(),
              height: z.number().exactOptional(),
              mac: z.string(),
              map_id: z.uuid(),
              orientation: z.number(),
              reason: z.string().exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        floorplans: z
          .array(
            z.object({
              action: z.string(),
              id: z.uuid(),
              map_id: z.uuid(),
              name: z.string(),
              reason: z.string().exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        site_id: z.uuid(),
        summary: z.object({
          num_ap_assigned: z.int(),
          num_inv_assigned: z.int(),
          num_map_assigned: z.int(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSitetemplates: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(SitetemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSitetemplates: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        auto_upgrade: z
          .object({
            day_of_week: z.string().exactOptional(),
            enabled: z.boolean().exactOptional(),
            time_of_day: z.string().exactOptional(),
            version: z.string().exactOptional(),
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        vars: z
          .object({ SSID_STR: z.string().exactOptional(), VLAN_ID: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .output(SitetemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSitetemplatesSitetemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitetemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(SitetemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSitetemplatesSitetemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitetemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        auto_upgrade: z
          .object({
            day_of_week: z.string().exactOptional(),
            enabled: z.boolean().exactOptional(),
            time_of_day: z.string().exactOptional(),
            version: z.string().exactOptional(),
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        vars: z
          .object({ SSID_STR: z.string().exactOptional(), VLAN_ID: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .output(SitetemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSitetemplatesSitetemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sitetemplate_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsoroles: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(SsoroleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSsoroles: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        privileges: z
          .array(PrivilegesSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SsoroleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsorolesSsoroleId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(SsoroleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSsorolesSsoroleId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        privileges: z
          .array(PrivilegesSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SsoroleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSsorolesSsoroleId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssorole_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsos: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(SsoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSsos: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        custom_logout_url: z
          .string()
          .meta({
            description:
              'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
          })
          .exactOptional(),
        default_role: z
          .string()
          .meta({
            description:
              'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
          })
          .exactOptional(),
        domain: z.string().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        idp_cert: z
          .string()
          .meta({
            description: 'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
          })
          .exactOptional(),
        idp_sign_algo: z
          .string()
          .meta({ description: 'if `idp_type`==`saml`. Signing algorithm for SAML Assertion' })
          .exactOptional(),
        idp_sso_url: z.string().meta({ description: 'IDP Single-Sign-On URL' }).exactOptional(),
        idp_type: z.enum(['saml', 'ldap', 'oauth']).default('saml').exactOptional(),
        ignore_unmatched_roles: z
          .boolean()
          .meta({
            description:
              'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
          })
          .exactOptional(),
        issuer: z
          .string()
          .meta({ description: 'if `idp_type`==`saml`. IDP issuer URL' })
          .exactOptional(),
        ldap_base_dn: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_bind_dn: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_bind_password: z
          .string()
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_certs: z
          .array(z.string())
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_client_cert: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_client_key: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_group_attr: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_group_dn: z.string().meta({ description: 'if `ldap_type`==`custom`' }).exactOptional(),
        ldap_group_filter: z
          .string()
          .meta({ description: 'if `ldap_type`==`custom`' })
          .exactOptional(),
        ldap_server_hosts: z
          .array(z.string())
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_type: z
          .enum(['ad', 'okta', 'custom'])
          .default('ad')
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_user_filter: z
          .string()
          .meta({
            description:
              '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name' }),
        nameid_format: z
          .enum(['email', 'unspecified'])
          .default('email')
          .meta({ description: 'if `idp_type`==`saml`' })
          .exactOptional(),
        oauth_cc_client_id: z
          .string()
          .meta({
            description: 'if `oauth_type`==`okta`, Client Credentials',
            examples: ['e60da615-7def-4c5a-8196-43675f45e174'],
          })
          .exactOptional(),
        oauth_cc_client_secret: z
          .string()
          .meta({
            description:
              'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
            examples: ['akL8Q~5kWFMVFYl4TFZ3fi~7cMdyDONi6cj01cpH'],
          })
          .exactOptional(),
        oauth_discovery_url: z
          .string()
          .meta({ description: 'if `idp_type`==`oauth`' })
          .exactOptional(),
        oauth_ropc_client_id: z
          .string()
          .meta({
            description: 'ropc = Resource Owner Password Credentials',
            examples: ['9ce04c97-b5b1-4ec8-af17-f5ed42d2daf7'],
          })
          .exactOptional(),
        oauth_ropc_secret: z
          .string()
          .meta({
            description: 'oauth_ropc_client_secret can be empty if oauth_type is azure',
            examples: ['blM9R~6kWFMVFYl4TFZ3fi~8cMdyDONi6cj01dqI'],
          })
          .exactOptional(),
        oauth_tenant_id: z
          .string()
          .meta({
            description: 'if `oauth_type`==`okta`, oauth_tenant_id',
            examples: ['dev-88336535'],
          })
          .exactOptional(),
        oauth_type: z.enum(['azure', 'okta']).default('azure').exactOptional(),
        role_attr_extraction: z
          .string()
          .meta({
            description:
              'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
          })
          .exactOptional(),
        role_attr_from: z
          .string()
          .default('role')
          .meta({ description: ' name of the attribute in SAML Assertion to extract role from' })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(SsoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsosSsoId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(SsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdSsosSsoId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        custom_logout_url: z
          .string()
          .meta({
            description:
              'optional, a URL we will redirect the user after user logout from Mist (for some IdP which supports a custom logout URL that is different from SP-initiated SLO process)',
          })
          .exactOptional(),
        default_role: z
          .string()
          .meta({
            description:
              'default role to assign if there’s no match. By default, an assertion is treated as invalid when there’s no role matched',
          })
          .exactOptional(),
        domain: z.string().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        idp_cert: z
          .string()
          .meta({
            description: 'if `idp_type`==`saml`. IDP Cert (used to verify the signed response)',
          })
          .exactOptional(),
        idp_sign_algo: z
          .string()
          .meta({ description: 'if `idp_type`==`saml`. Signing algorithm for SAML Assertion' })
          .exactOptional(),
        idp_sso_url: z.string().meta({ description: 'IDP Single-Sign-On URL' }).exactOptional(),
        idp_type: z.enum(['saml', 'ldap', 'oauth']).default('saml').exactOptional(),
        ignore_unmatched_roles: z
          .boolean()
          .meta({
            description:
              'ignore any unmatched roles provided in assertion. By default, an assertion is treated as invalid for any unmatched role',
          })
          .exactOptional(),
        issuer: z
          .string()
          .meta({ description: 'if `idp_type`==`saml`. IDP issuer URL' })
          .exactOptional(),
        ldap_base_dn: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_bind_dn: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_bind_password: z
          .string()
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_certs: z
          .array(z.string())
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_client_cert: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_client_key: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_group_attr: z.string().meta({ description: 'if `idp_type`==`ldap`' }).exactOptional(),
        ldap_group_dn: z.string().meta({ description: 'if `ldap_type`==`custom`' }).exactOptional(),
        ldap_group_filter: z
          .string()
          .meta({ description: 'if `ldap_type`==`custom`' })
          .exactOptional(),
        ldap_server_hosts: z
          .array(z.string())
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_type: z
          .enum(['ad', 'okta', 'custom'])
          .default('ad')
          .meta({ description: 'if `idp_type`==`ldap`' })
          .exactOptional(),
        ldap_user_filter: z
          .string()
          .meta({
            description:
              '* if `ldap_type`==`ad`: "(CN=%s)"\n* if `ldap_type`==`okta`: "(uid=%s)"\n* if `ldap_type`==`custom`',
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name' }),
        nameid_format: z
          .enum(['email', 'unspecified'])
          .default('email')
          .meta({ description: 'if `idp_type`==`saml`' })
          .exactOptional(),
        oauth_cc_client_id: z
          .string()
          .meta({
            description: 'if `oauth_type`==`okta`, Client Credentials',
            examples: ['e60da615-7def-4c5a-8196-43675f45e174'],
          })
          .exactOptional(),
        oauth_cc_client_secret: z
          .string()
          .meta({
            description:
              'if `oauth_type`==`okta`, oauth_cc_client_secret is RSA private key, of the form "-----BEGIN RSA PRIVATE KEY--...."',
            examples: ['akL8Q~5kWFMVFYl4TFZ3fi~7cMdyDONi6cj01cpH'],
          })
          .exactOptional(),
        oauth_discovery_url: z
          .string()
          .meta({ description: 'if `idp_type`==`oauth`' })
          .exactOptional(),
        oauth_ropc_client_id: z
          .string()
          .meta({
            description: 'ropc = Resource Owner Password Credentials',
            examples: ['9ce04c97-b5b1-4ec8-af17-f5ed42d2daf7'],
          })
          .exactOptional(),
        oauth_ropc_secret: z
          .string()
          .meta({
            description: 'oauth_ropc_client_secret can be empty if oauth_type is azure',
            examples: ['blM9R~6kWFMVFYl4TFZ3fi~8cMdyDONi6cj01dqI'],
          })
          .exactOptional(),
        oauth_tenant_id: z
          .string()
          .meta({
            description: 'if `oauth_type`==`okta`, oauth_tenant_id',
            examples: ['dev-88336535'],
          })
          .exactOptional(),
        oauth_type: z.enum(['azure', 'okta']).default('azure').exactOptional(),
        role_attr_extraction: z
          .string()
          .meta({
            description:
              'optional, custom role attribute parsing scheme\n\nSupported Role Parsing Schemes\n<table><tr><th>Name</th><th>Scheme</th></tr><tr><td>cn</td><td><ul><li>The expected role attribute format in SAML Assertion is “CN=cn,OU=ou1,OU=ou2,…”</li><li>CN (the key) is case insensitive and exactly 1 CN is expected (or the entire entry will be ignored)</li><li>E.g. if role attribute is “CN=cn,OU=ou1,OU=ou2” then parsed role value is “cn”</li></ul></td></tr></table>',
          })
          .exactOptional(),
        role_attr_from: z
          .string()
          .default('role')
          .meta({ description: ' name of the attribute in SAML Assertion to extract role from' })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(SsoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSsosSsoId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsosSsoIdFailures: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({ detail: z.string(), saml_assertion_xml: z.string(), timestamp: z.number() }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsosSsoIdMetadata: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(
      z.object({
        acs_url: z
          .string()
          .meta({ examples: ['https://api.mist.com/api/v1/saml/llDfa13f/login'], readOnly: true }),
        entity_id: z
          .string()
          .meta({ examples: ['https://api.mist.com/api/v1/saml/llDfa13f/login'], readOnly: true }),
        logout_url: z
          .string()
          .meta({ examples: ['https://api.mist.com/api/v1/saml/llDfa13f/logout'], readOnly: true }),
        metadata_xml: z
          .string()
          .meta({
            examples: [
              '<?xml version="1.0" encoding="UTF-8"?><md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="https://api.mist.com/api/v1/saml/llDfa13f/login" validUntil="2027-10-12T21:59:01Z" xmlns:ds="http://www.w3.org/2000/09/xmldsig#"><md:SPSSODescriptor AuthnRequestsSigned="false" WantAssertionsSigned="true" protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol"><md:NameIDFormat>urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified</md:NameIDFormat><md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://api.mist.com/api/v1/saml/llDfa13f/login" index="0" isDefault="true"/></md:SPSSODescriptor></md:EntityDescriptor>',
            ],
            readOnly: true,
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsosSsoIdMetadataXml: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sso_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.file().meta({ description: 'File' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsrUpgrade: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(SsrUpgradeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSsrUpgrade: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        channel: z
          .enum(['stable', 'beta', 'alpha'])
          .default('stable')
          .meta({ description: 'upgrade channel to follow' })
          .exactOptional(),
        device_ids: z.array(z.uuid()).meta({ description: 'list of 128T device IDs to upgrade' }),
        reboot_at: z
          .int()
          .meta({
            description:
              'reboot start time in epoch seconds, default is start_time, -1 disables reboot',
          })
          .exactOptional(),
        start_time: z
          .int()
          .meta({
            description:
              '128T firmware download start time in epoch seconds, default is now, -1 disables download',
          })
          .exactOptional(),
        strategy: z
          .enum(['big_bang', 'serial'])
          .default('big_bang')
          .meta({ description: '* `big_bang`: upgrade all at once\n* `serial`: one at a time' })
          .exactOptional(),
        version: z
          .string()
          .min(1)
          .meta({ description: '128T firmware version to upgrade (e.g. 5.3.0-93)' })
          .exactOptional(),
      }),
    )
    .output(SsrUpgradeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSsrUpgradeUpgradeIdCancel: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdSsrVersions: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        channel: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            _version: z.string().min(1),
            default: z.boolean().exactOptional(),
            package: z.string().min(1),
            version: z.string().min(1),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStats: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(StatsOrgSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsAssets: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(z.array(StatsAssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsAssetsCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum(['site_id', 'mac', 'map_id', 'ibeacon_uuid', 'ibeacon_major', 'ibeacon_minor'])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsAssetsSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_id: z.uuid().exactOptional(),
        mac: z.string().exactOptional(),
        device_name: z.string().exactOptional(),
        name: z.string().exactOptional(),
        map_id: z.uuid().exactOptional(),
        ibeacon_uuid: z.uuid().exactOptional(),
        ibeacon_major: z.string().exactOptional(),
        ibeacon_minor: z.string().exactOptional(),
        eddystone_uid_namespace: z.string().exactOptional(),
        eddystone_uid_instance: z.string().exactOptional(),
        eddystone_url: z.string().exactOptional(),
        ap_mac: z.string().exactOptional(),
        beam: z.int().exactOptional(),
        rssi: z.int().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(StatsAssetSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsBgpPeersCount: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z.object({
        distinct: z.string().exactOptional(),
        end: z.number().exactOptional(),
        limit: z.int().exactOptional(),
        results: z
          .array(z.object({ count: z.int().exactOptional(), mac: z.string().exactOptional() }))
          .exactOptional(),
        start: z.number().exactOptional(),
        total: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsBgpPeersSearch: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z.object({
        end: z.number().exactOptional(),
        limit: z.int().exactOptional(),
        results: z.array(StatsBgpSchema).exactOptional(),
        start: z.number().exactOptional(),
        total: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsDevices: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        type: z.enum(['ap', 'switch', 'gateways', 'all']).default('ap').exactOptional(),
        status: z.enum(['all', 'connected', 'disconnected']).default('all').exactOptional(),
        site_id: z.uuid().exactOptional(),
        mac: z.string().exactOptional(),
        evpntopo_id: z.uuid().exactOptional(),
        evpn_unused: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(z.union([StatsDeviceApSchema, StatsDeviceSwitchSchema, StatsDeviceGatewaySchema])),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsMxedges: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        for_site: z.enum(['true', 'false', 'any']).default('false').exactOptional(),
      }),
    )
    .output(z.array(StatsMxedgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsMxedgesMxedgeId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(StatsMxedgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsOtherdevicesDeviceMac: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(StatsDeviceOtherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsPortsSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        full_duplex: z.boolean().exactOptional(),
        mac: z.string().exactOptional(),
        neighbor_mac: z.string().exactOptional(),
        neighbor_port_desc: z.string().exactOptional(),
        neighbor_system_name: z.string().exactOptional(),
        poe_disabled: z.boolean().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_on: z.boolean().exactOptional(),
        port_id: z.string().exactOptional(),
        port_mac: z.string().exactOptional(),
        power_draw: z.number().exactOptional(),
        tx_pkts: z.int().exactOptional(),
        rx_pkts: z.int().exactOptional(),
        rx_bytes: z.int().exactOptional(),
        tx_bps: z.int().exactOptional(),
        rx_bps: z.int().exactOptional(),
        tx_errors: z.int().exactOptional(),
        rx_errors: z.int().exactOptional(),
        tx_mcast_pkts: z.int().exactOptional(),
        tx_bcast_pkts: z.int().exactOptional(),
        rx_mcast_pkts: z.int().exactOptional(),
        rx_bcast_pkts: z.int().exactOptional(),
        speed: z.int().exactOptional(),
        mac_limit: z.int().exactOptional(),
        mac_count: z.int().exactOptional(),
        up: z.boolean().exactOptional(),
        stp_state: z
          .enum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'])
          .exactOptional(),
        stp_role: z
          .enum(['designated', 'backup', 'alternate', 'root', 'root-prevented'])
          .exactOptional(),
        auth_state: z.enum(['init', 'authenticated', 'authenticating', 'held']).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z.array(StatsSwitchPortSchema),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsSwitchPortsCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum([
            'port_id',
            'port_mac',
            'full_duplex',
            'mac',
            'neighbor_mac',
            'neighbor_port_desc',
            'neighbor_system_name',
            'poe_disabled',
            'poe_mode',
            'poe_on',
            'speed',
            'up',
          ])
          .default('mac')
          .exactOptional(),
        full_duplex: z.boolean().exactOptional(),
        mac: z.string().exactOptional(),
        neighbor_mac: z.string().exactOptional(),
        neighbor_port_desc: z.string().exactOptional(),
        neighbor_system_name: z.string().exactOptional(),
        poe_disabled: z.boolean().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_on: z.boolean().exactOptional(),
        port_id: z.string().exactOptional(),
        port_mac: z.string().exactOptional(),
        power_draw: z.number().exactOptional(),
        tx_pkts: z.int().exactOptional(),
        rx_pkts: z.int().exactOptional(),
        rx_bytes: z.int().exactOptional(),
        tx_bps: z.int().exactOptional(),
        rx_bps: z.int().exactOptional(),
        tx_mcast_pkts: z.int().exactOptional(),
        tx_bcast_pkts: z.int().exactOptional(),
        rx_mcast_pkts: z.int().exactOptional(),
        rx_bcast_pkts: z.int().exactOptional(),
        speed: z.int().exactOptional(),
        stp_state: z
          .enum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'])
          .exactOptional(),
        stp_role: z
          .enum(['designated', 'backup', 'alternate', 'root', 'root-prevented'])
          .exactOptional(),
        auth_state: z.enum(['init', 'authenticated', 'authenticating', 'held']).exactOptional(),
        up: z.boolean().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(z.object({ count: z.int(), mac: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsTunnelsCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.literal('auth_algo').exactOptional(),
        type: z.enum(['wxtunnel', 'wan']).default('wxtunnel').exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsTunnelsSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxcluster_id: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        wxtunnel_id: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        node: z.string().exactOptional(),
        peer_ip: z.string().exactOptional(),
        peer_host: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        tunnel_name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        auth_algo: z.string().exactOptional(),
        encrypt_algo: z.string().exactOptional(),
        ike_version: z.string().exactOptional(),
        up: z.string().exactOptional(),
        type: z.enum(['wxtunnel', 'wan']).default('wxtunnel').exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z.array(z.union([StatsMxtunnelSchema, StatsWantunnelSchema])),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsVpnPeersCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdStatsVpnPeersSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.number(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(
            z.object({
              is_active: z
                .boolean()
                .meta({ description: 'Redundancy status of the associated interface' })
                .exactOptional(),
              last_seen: z.number().exactOptional(),
              latency: z.number().exactOptional(),
              mac: z.string().min(1).meta({ description: 'router mac address' }).exactOptional(),
              mos: z.number().exactOptional(),
              mtu: z.int().exactOptional(),
              org_id: z.string().min(1).exactOptional(),
              peer_mac: z
                .string()
                .min(1)
                .meta({ description: 'peer router mac address' })
                .exactOptional(),
              peer_port_id: z
                .string()
                .min(1)
                .meta({ description: 'peer router device interface' })
                .exactOptional(),
              peer_router_name: z.string().min(1).exactOptional(),
              peer_site_id: z.string().min(1).exactOptional(),
              port_id: z
                .string()
                .min(1)
                .meta({ description: 'router device interface' })
                .exactOptional(),
              router_name: z.string().min(1).exactOptional(),
              site_id: z.string().min(1).exactOptional(),
              type: z
                .string()
                .min(1)
                .meta({ description: '`ipsec`for SRX, `svr` for 128T' })
                .exactOptional(),
              up: z.boolean().exactOptional(),
              uptime: z.int().exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.number(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdSubscriptions: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdSubscriptions: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdTemplates: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(TemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdTemplates: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        applies: z
          .object({
            org_id: z
              .uuid()
              .meta({
                description:
                  'org id, should be the same as the org, this shadows sitegroup_ids and site_ids',
              })
              .exactOptional(),
            site_ids: z.array(z.uuid()).meta({ description: 'list of site ids' }).exactOptional(),
            sitegroup_ids: z
              .array(z.uuid())
              .meta({ description: 'list of sitegroup ids' })
              .exactOptional(),
          })
          .meta({
            description:
              'where this template should be applied to, can be org_id, site_ids, sitegroup_ids',
          })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        deviceprofile_ids: z
          .array(z.uuid())
          .meta({ description: 'list of Device Profile ids' })
          .exactOptional(),
        exceptions: z
          .object({
            site_ids: z.array(z.uuid()).meta({ description: 'list of site ids' }).exactOptional(),
            sitegroup_ids: z
              .array(z.uuid())
              .meta({ description: 'list of sitegroup ids' })
              .exactOptional(),
          })
          .meta({ description: 'where this template should not be applied to (takes precedence)' })
          .exactOptional(),
        filter_by_deviceprofile: z
          .boolean()
          .meta({ description: 'whether to further filter by Device Profile' })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
      }),
    )
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdTemplatesTemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        template_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(TemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdTemplatesTemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        template_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        applies: z
          .object({
            org_id: z
              .uuid()
              .meta({
                description:
                  'org id, should be the same as the org, this shadows sitegroup_ids and site_ids',
              })
              .exactOptional(),
            site_ids: z.array(z.uuid()).meta({ description: 'list of site ids' }).exactOptional(),
            sitegroup_ids: z
              .array(z.uuid())
              .meta({ description: 'list of sitegroup ids' })
              .exactOptional(),
          })
          .meta({
            description:
              'where this template should be applied to, can be org_id, site_ids, sitegroup_ids',
          })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        deviceprofile_ids: z
          .array(z.uuid())
          .meta({ description: 'list of Device Profile ids' })
          .exactOptional(),
        exceptions: z
          .object({
            site_ids: z.array(z.uuid()).meta({ description: 'list of site ids' }).exactOptional(),
            sitegroup_ids: z
              .array(z.uuid())
              .meta({ description: 'list of sitegroup ids' })
              .exactOptional(),
          })
          .meta({ description: 'where this template should not be applied to (takes precedence)' })
          .exactOptional(),
        filter_by_deviceprofile: z
          .boolean()
          .meta({ description: 'whether to further filter by Device Profile' })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
      }),
    )
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdTemplatesTemplateId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        template_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdTemplatesTemplateIdClone: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        template_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        name: z.string().exactOptional(),
      }),
    )
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdTickets: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(z.array(TicketSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdTickets: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        case_number: z.string().meta({ readOnly: true }).exactOptional(),
        comments: z
          .array(
            z.object({
              attachments: z
                .array(
                  z.object({
                    content_type: z.string().exactOptional(),
                    content_url: z.string().exactOptional(),
                    size: z.int().exactOptional(),
                  }),
                )
                .exactOptional(),
              author: z.string(),
              comment: z.string(),
              created_at: z.int(),
            }),
          )
          .exactOptional(),
        created_at: z.int().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        requester: z.string().meta({ readOnly: true }).exactOptional(),
        requester_email: z.email().meta({ description: 'email of the requester' }).exactOptional(),
        status: z
          .enum(['open', 'pending', 'solved', 'closed'])
          .meta({
            description:
              'Status open: ticket is open, Mist is working on it \n* pending: ticket is open and Requester attention is needed (e.g. Mist is asking for some more information) \n* solved: ticket is marked as solved / considered by Mist (requester can update it, causing it to re-open; or rate it) \n* closed: ticket is archived and cannot be changed',
          })
          .exactOptional(),
        subject: z.string(),
        type: z.string().meta({ description: 'question (default) / bug / critical' }),
        updated_at: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdTicketsCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.enum(['status', 'type']).default('status').exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdTicketsTicketId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ticket_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(TicketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdTicketsTicketId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ticket_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        case_number: z.string().meta({ readOnly: true }).exactOptional(),
        comments: z
          .array(
            z.object({
              attachments: z
                .array(
                  z.object({
                    content_type: z.string().exactOptional(),
                    content_url: z.string().exactOptional(),
                    size: z.int().exactOptional(),
                  }),
                )
                .exactOptional(),
              author: z.string(),
              comment: z.string(),
              created_at: z.int(),
            }),
          )
          .exactOptional(),
        created_at: z.int().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        requester: z.string().meta({ readOnly: true }).exactOptional(),
        requester_email: z.email().meta({ description: 'email of the requester' }).exactOptional(),
        status: z
          .enum(['open', 'pending', 'solved', 'closed'])
          .meta({
            description:
              'Status open: ticket is open, Mist is working on it \n* pending: ticket is open and Requester attention is needed (e.g. Mist is asking for some more information) \n* solved: ticket is marked as solved / considered by Mist (requester can update it, causing it to re-open; or rate it) \n* closed: ticket is archived and cannot be changed',
          })
          .exactOptional(),
        subject: z.string(),
        type: z.string().meta({ description: 'question (default) / bug / critical' }),
        updated_at: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdTicketsTicketIdComments: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ticket_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        comment: z.string().exactOptional(),
      }),
    )
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdTroubleshoot: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mac: z.string().exactOptional(),
        site_id: z.uuid().exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        type: z.enum(['wireless', 'wired', 'wan']).exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int().exactOptional(),
        results: z
          .array(
            z.object({
              category: z.string().exactOptional(),
              reason: z.string().exactOptional(),
              recommendation: z.string().exactOptional(),
              text: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        start: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdVpns: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(VpnSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdVpns: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.int().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1),
        paths: z.record(
          z.string(),
          z.object({
            bfd_profile: z.enum(['broadband', 'lte']).default('broadband').exactOptional(),
            ip: z
              .string()
              .min(1)
              .meta({ description: 'if different from the wan port' })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(VpnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdVpnsVpnId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vpn_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(VpnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdVpnsVpnId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vpn_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.int().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1),
        paths: z.record(
          z.string(),
          z.object({
            bfd_profile: z.enum(['broadband', 'lte']).default('broadband').exactOptional(),
            ip: z
              .string()
              .min(1)
              .meta({ description: 'if different from the wan port' })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(VpnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdVpnsVpnId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vpn_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWebhooks: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdWebhooks: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'whether webhook is enabled' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        headers: z
          .object({})
          .nullable()
          .meta({
            description:
              'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().nullable().meta({ description: 'name of the webhook' }).exactOptional(),
        secret: z
          .string()
          .nullable()
          .meta({
            description:
              'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
          })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        splunk_token: z
          .string()
          .nullable()
          .meta({
            description:
              'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
          })
          .exactOptional(),
        topics: z
          .array(
            z.enum([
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
            ]),
          )
          .default([])
          .meta({
            description:
              'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
          })
          .exactOptional(),
        type: z
          .enum(['http-post', 'splunk'])
          .nullable()
          .meta({ description: 'http-post (default) / splunk / google-pubsub / aws-sns' })
          .exactOptional(),
        url: z.string().nullable().exactOptional(),
        verify_cert: z
          .boolean()
          .default(false)
          .meta({ description: 'when url uses HTTPS, whether to verify the certificate' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWebhooksWebhookId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdWebhooksWebhookId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'whether webhook is enabled' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        headers: z
          .object({})
          .nullable()
          .meta({
            description:
              'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().nullable().meta({ description: 'name of the webhook' }).exactOptional(),
        secret: z
          .string()
          .nullable()
          .meta({
            description:
              'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
          })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        splunk_token: z
          .string()
          .nullable()
          .meta({
            description:
              'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
          })
          .exactOptional(),
        topics: z
          .array(
            z.enum([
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
            ]),
          )
          .default([])
          .meta({
            description:
              'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
          })
          .exactOptional(),
        type: z
          .enum(['http-post', 'splunk'])
          .nullable()
          .meta({ description: 'http-post (default) / splunk / google-pubsub / aws-sns' })
          .exactOptional(),
        url: z.string().nullable().exactOptional(),
        verify_cert: z
          .boolean()
          .default(false)
          .meta({ description: 'when url uses HTTPS, whether to verify the certificate' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdWebhooksWebhookId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWiredClientsCount: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum(['port_id', 'vlan', 'mac', 'device_mac', 'site_id', 'type'])
          .default('mac')
          .exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWiredClientsSearch: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_id: z.string().exactOptional(),
        device_mac: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        port_id: z.string().exactOptional(),
        vlan: z.int().exactOptional(),
        ip: z.string().exactOptional(),
        manufacture: z.string().exactOptional(),
        text: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.number(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(WiredClientResponseSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.number(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWlans: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(WlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdWlans: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        acct_interim_interval: z
          .int()
          .min(0)
          .max(65535)
          .default(0)
          .meta({
            description:
              'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
          })
          .exactOptional(),
        acct_servers: z
          .array(AcctServerSchema)
          .meta({
            description:
              'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
          })
          .exactOptional(),
        airwatch: WlanAirwatchSchema.exactOptional(),
        allow_ipv6_ndp: z
          .boolean()
          .default(true)
          .meta({
            description:
              'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
          })
          .exactOptional(),
        allow_mdns: z
          .boolean()
          .default(false)
          .meta({
            description:
              'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
          })
          .exactOptional(),
        allow_ssdp: z
          .boolean()
          .default(false)
          .meta({ description: 'only applicable when `limit_bcast`==`tru`e, which allows SSDP' })
          .exactOptional(),
        ap_ids: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'list of device ids' })
          .exactOptional(),
        app_limit: z
          .object({
            apps: z
              .object({})
              .meta({
                description:
                  'map from app key to bandwidth in kbps. app key defined in Get Application List',
              })
              .exactOptional(),
            enabled: z.boolean().exactOptional(),
            wxtag_ids: z
              .object({})
              .meta({
                description: 'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps',
              })
              .exactOptional(),
          })
          .meta({ description: 'bandwidth limiting for apps (applies to up/down)' })
          .exactOptional(),
        app_qos: WlanAppQosSchema.exactOptional(),
        apply_to: z.enum(['site', 'wxtags', 'aps']).nullable().exactOptional(),
        arp_filter: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to enable smart arp filter' })
          .exactOptional(),
        auth: WlanAuthSchema.exactOptional(),
        auth_server_selection: z
          .enum(['ordered', 'unordered'])
          .nullable()
          .default('ordered')
          .meta({
            description: 'When ordered, AP will prefer and go back to the first server if possible',
          })
          .exactOptional(),
        auth_servers: z
          .array(AuthServerSchema)
          .meta({
            description:
              'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
          })
          .exactOptional(),
        auth_servers_nas_id: z
          .string()
          .nullable()
          .meta({
            description:
              'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
          })
          .exactOptional(),
        auth_servers_nas_ip: z
          .string()
          .nullable()
          .meta({ description: 'optional, NAS-IP-ADDRESS to use' })
          .exactOptional(),
        auth_servers_retries: z
          .int()
          .default(2)
          .meta({ description: 'radius auth session retries' })
          .exactOptional(),
        auth_servers_timeout: z
          .int()
          .default(5)
          .meta({ description: 'radius auth session timeout' })
          .exactOptional(),
        band: z
          .string()
          .meta({
            description:
              '`band` is deprecated and kept for backward compability. Use bands instead',
            deprecated: true,
          })
          .exactOptional(),
        band_steer: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to enable band_steering, this works only when band==both' })
          .exactOptional(),
        band_steer_force_band5: z
          .boolean()
          .default(false)
          .meta({ description: 'force dual-band capable client to connect to 5G' })
          .exactOptional(),
        bands: z
          .array(z.enum(['24', '5', '6']))
          .default(['24', '5'])
          .meta({ description: 'list of radios that the wlan should apply to' })
          .exactOptional(),
        block_blacklist_clients: z
          .boolean()
          .meta({
            description: 'whether to block the clients in the blacklist (up to first 256 macs)',
          })
          .exactOptional(),
        bonjour: WlanBonjourSchema.exactOptional(),
        cisco_cwa: WlanCiscoCwaSchema.exactOptional(),
        client_limit_down: z.int().meta({ description: 'kbps' }).exactOptional(),
        client_limit_down_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if downlink limiting per-client is enabled' })
          .exactOptional(),
        client_limit_up: z.int().meta({ description: 'kbps' }).exactOptional(),
        client_limit_up_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if uplink limiting per-client is enabled' })
          .exactOptional(),
        coa_servers: z
          .array(CoaServerSchema)
          .nullable()
          .meta({ description: 'list of COA (change of authorization) servers, optional' })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        disable_11ax: z
          .boolean()
          .default(false)
          .meta({ description: 'some old WLAN drivers may not be compatible' })
          .exactOptional(),
        disable_ht_vht_rates: z
          .boolean()
          .default(false)
          .meta({ description: 'to disable ht or vht rates' })
          .exactOptional(),
        disable_uapsd: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable U-APSD' })
          .exactOptional(),
        disable_v1_roam_notify: z
          .boolean()
          .default(true)
          .meta({ description: 'disable sending v2 roam notification messages' })
          .exactOptional(),
        disable_v2_roam_notify: z
          .boolean()
          .default(false)
          .meta({ description: 'disable sending v2 roam notification messages' })
          .exactOptional(),
        disable_wmm: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable WMM' })
          .exactOptional(),
        dns_server_rewrite: z
          .object({
            enabled: z.boolean().exactOptional(),
            radius_groups: z
              .object({})
              .meta({
                description: 'map between radius_group and the desired DNS server (IPv4 only)',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
          })
          .exactOptional(),
        dtim: z.int().default(2).exactOptional(),
        dynamic_psk: z
          .object({
            default_psk: z
              .string()
              .min(8)
              .max(63)
              .meta({
                description: 'default PSK to use if cloud WLC is not available, 8-63 characters',
              })
              .exactOptional(),
            default_vlan_id: z.int().nullable().exactOptional(),
            enabled: z.boolean().exactOptional(),
            source: z.enum(['radius', 'cloud_psks']).default('radius').exactOptional(),
            vlan_ids: z.array(z.int().min(1).max(4094).nullable()).exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
          })
          .exactOptional(),
        dynamic_vlan: z
          .object({
            default_vlan_id: z
              .int()
              .min(1)
              .max(4094)
              .nullable()
              .default(999)
              .meta({ description: 'vlan_id to use when there’s no match from RADIUS' })
              .exactOptional(),
            enabled: z
              .boolean()
              .default(false)
              .meta({ description: 'whether to enable dynamic vlan' })
              .exactOptional(),
            local_vlan_ids: z
              .array(z.int().min(1).max(4094).nullable())
              .meta({ description: 'vlan_ids to be locally bridged' })
              .exactOptional(),
            type: z
              .enum(['standard', 'airespace-interface-name'])
              .nullable()
              .meta({
                description:
                  'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
              })
              .exactOptional(),
            vlans: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'for 802.1x' })
          .exactOptional(),
        enable_local_keycaching: z
          .boolean()
          .default(false)
          .meta({ description: 'enable AP-AP keycaching via multicast' })
          .exactOptional(),
        enable_wireless_bridging: z
          .boolean()
          .meta({
            description:
              'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'if this wlan is enabled' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        hide_ssid: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to hide SSID in beacon' })
          .exactOptional(),
        hostname_ie: z
          .boolean()
          .default(false)
          .meta({ description: 'include hostname inside IE in AP beacons / probe responses' })
          .exactOptional(),
        hotspot20: WlanHotspot20Schema.exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        interface: z
          .enum(['all', 'eth0', 'eth1', 'eth2', 'eth3', 'wxtunnel', 'mxtunnel', 'site_mxedge'])
          .default('all')
          .meta({ description: 'where this WLAN will be connected to' })
          .exactOptional(),
        isolation: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to allow clients to talk to each other' })
          .exactOptional(),
        l2_isolation: z
          .boolean()
          .default(false)
          .meta({
            description:
              'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
          })
          .exactOptional(),
        legacy_overds: z
          .boolean()
          .meta({
            description:
              'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
          })
          .exactOptional(),
        limit_bcast: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
          })
          .exactOptional(),
        limit_probe_response: z
          .boolean()
          .meta({ description: 'limit probe response base on some heuristic rules' })
          .exactOptional(),
        max_idletime: z
          .int()
          .min(60)
          .max(86400)
          .default(1800)
          .meta({ description: 'max idle time in seconds' })
          .exactOptional(),
        mist_nac: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description:
                  'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
              })
              .exactOptional(),
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mxtunnel: z
          .object({})
          .meta({
            description:
              'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
          })
          .exactOptional(),
        mxtunnel_id: z
          .uuid()
          .nullable()
          .meta({ description: 'when `interface`=`mxtunnel`, id of the Mist Tunnel' })
          .exactOptional(),
        mxtunnel_name: z
          .string()
          .nullable()
          .default('default')
          .meta({
            description:
              'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
          })
          .exactOptional(),
        no_static_dns: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to only allow client to use DNS that we’ve learned from DHCP response',
          })
          .exactOptional(),
        no_static_ip: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to only allow client that we’ve learned from DHCP exchange to talk',
          })
          .exactOptional(),
        portal: WlanPortalSchema.exactOptional(),
        portal_allowed_hostnames: z
          .array(z.string())
          .meta({ description: 'list of hostnames without http(s):// (matched by substring)' })
          .exactOptional(),
        portal_allowed_subnets: z
          .array(z.string())
          .meta({ description: 'list of CIDRs' })
          .exactOptional(),
        portal_api_secret: z
          .string()
          .nullable()
          .meta({
            description:
              'api secret (auto-generated) that can be used to sign guest authorization requests',
          })
          .exactOptional(),
        portal_denied_hostnames: z
          .array(z.string())
          .meta({
            description:
              'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
          })
          .exactOptional(),
        portal_image: z
          .url()
          .nullable()
          .meta({ description: 'Url of portal background image' })
          .exactOptional(),
        portal_sso_url: z.string().nullable().exactOptional(),
        portal_template_url: z
          .string()
          .nullable()
          .meta({
            description:
              'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
          })
          .exactOptional(),
        qos: z
          .object({
            class: z
              .enum(['background', 'best_effort', 'video', 'voice'])
              .default('best_effort')
              .exactOptional(),
            overwrite: z
              .boolean()
              .default(false)
              .meta({ description: 'whether to overwrite QoS' })
              .exactOptional(),
          })
          .exactOptional(),
        radsec: RadsecSchema.exactOptional(),
        rateset: z
          .object({
            '5': WlanDataratesSchema.exactOptional(),
            '24': WlanDataratesSchema.exactOptional(),
          })
          .exactOptional(),
        roam_mode: z
          .enum(['none', 'NONE', 'OKC', '11r'])
          .nullable()
          .default('none')
          .exactOptional(),
        schedule: z
          .object({
            enabled: z.boolean().default(false).exactOptional(),
            hours: z
              .object({})
              .meta({
                description:
                  'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
              })
              .exactOptional(),
          })
          .meta({ description: 'WLAN operating schedule, default is disabled' })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        sle_excluded: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to exclude this WLAN from SLE metrics' })
          .exactOptional(),
        ssid: z.string().meta({ description: 'the name of the SSID' }),
        template_id: z.uuid().nullable().exactOptional(),
        thumbnail: z
          .url()
          .nullable()
          .meta({ description: 'Url of portal background image thumbnail' })
          .exactOptional(),
        use_eapol_v1: z
          .boolean()
          .default(false)
          .meta({
            description:
              'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
          })
          .exactOptional(),
        vlan_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if vlan tagging is enabled' })
          .exactOptional(),
        vlan_id: z.int().min(1).max(4094).nullable().exactOptional(),
        vlan_ids: z
          .array(z.int().min(1).max(4094).nullable())
          .meta({ description: 'list of VLAN ids' })
          .exactOptional(),
        vlan_pooling: z
          .boolean()
          .default(false)
          .meta({
            description:
              'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
          })
          .exactOptional(),
        wlan_limit_down: z.int().meta({ description: 'kbps' }).exactOptional(),
        wlan_limit_down_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if downlink limiting for whole wlan is enabled' })
          .exactOptional(),
        wlan_limit_up: z.int().meta({ description: 'kbps' }).exactOptional(),
        wlan_limit_up_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if uplink limiting for whole wlan is enabled' })
          .exactOptional(),
        wxtag_ids: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'list of wxtag_ids' })
          .exactOptional(),
        wxtunnel_id: z
          .string()
          .nullable()
          .meta({ description: 'when `interface`=`wxtunnel`, id of the WXLAN Tunnel' })
          .exactOptional(),
        wxtunnel_remote_id: z
          .string()
          .nullable()
          .meta({ description: 'when `interface`=`wxtunnel`, remote tunnel identifier' })
          .exactOptional(),
      }),
    )
    .output(WlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWlansDerived: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        resolve: z.boolean().exactOptional(),
      }),
    )
    .output(WlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWlansWlanId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.array(WlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdWlansWlanId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        acct_interim_interval: z
          .int()
          .min(0)
          .max(65535)
          .default(0)
          .meta({
            description:
              'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
          })
          .exactOptional(),
        acct_servers: z
          .array(AcctServerSchema)
          .meta({
            description:
              'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
          })
          .exactOptional(),
        airwatch: WlanAirwatchSchema.exactOptional(),
        allow_ipv6_ndp: z
          .boolean()
          .default(true)
          .meta({
            description:
              'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
          })
          .exactOptional(),
        allow_mdns: z
          .boolean()
          .default(false)
          .meta({
            description:
              'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
          })
          .exactOptional(),
        allow_ssdp: z
          .boolean()
          .default(false)
          .meta({ description: 'only applicable when `limit_bcast`==`tru`e, which allows SSDP' })
          .exactOptional(),
        ap_ids: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'list of device ids' })
          .exactOptional(),
        app_limit: z
          .object({
            apps: z
              .object({})
              .meta({
                description:
                  'map from app key to bandwidth in kbps. app key defined in Get Application List',
              })
              .exactOptional(),
            enabled: z.boolean().exactOptional(),
            wxtag_ids: z
              .object({})
              .meta({
                description: 'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps',
              })
              .exactOptional(),
          })
          .meta({ description: 'bandwidth limiting for apps (applies to up/down)' })
          .exactOptional(),
        app_qos: WlanAppQosSchema.exactOptional(),
        apply_to: z.enum(['site', 'wxtags', 'aps']).nullable().exactOptional(),
        arp_filter: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to enable smart arp filter' })
          .exactOptional(),
        auth: WlanAuthSchema.exactOptional(),
        auth_server_selection: z
          .enum(['ordered', 'unordered'])
          .nullable()
          .default('ordered')
          .meta({
            description: 'When ordered, AP will prefer and go back to the first server if possible',
          })
          .exactOptional(),
        auth_servers: z
          .array(AuthServerSchema)
          .meta({
            description:
              'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
          })
          .exactOptional(),
        auth_servers_nas_id: z
          .string()
          .nullable()
          .meta({
            description:
              'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
          })
          .exactOptional(),
        auth_servers_nas_ip: z
          .string()
          .nullable()
          .meta({ description: 'optional, NAS-IP-ADDRESS to use' })
          .exactOptional(),
        auth_servers_retries: z
          .int()
          .default(2)
          .meta({ description: 'radius auth session retries' })
          .exactOptional(),
        auth_servers_timeout: z
          .int()
          .default(5)
          .meta({ description: 'radius auth session timeout' })
          .exactOptional(),
        band: z
          .string()
          .meta({
            description:
              '`band` is deprecated and kept for backward compability. Use bands instead',
            deprecated: true,
          })
          .exactOptional(),
        band_steer: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to enable band_steering, this works only when band==both' })
          .exactOptional(),
        band_steer_force_band5: z
          .boolean()
          .default(false)
          .meta({ description: 'force dual-band capable client to connect to 5G' })
          .exactOptional(),
        bands: z
          .array(z.enum(['24', '5', '6']))
          .default(['24', '5'])
          .meta({ description: 'list of radios that the wlan should apply to' })
          .exactOptional(),
        block_blacklist_clients: z
          .boolean()
          .meta({
            description: 'whether to block the clients in the blacklist (up to first 256 macs)',
          })
          .exactOptional(),
        bonjour: WlanBonjourSchema.exactOptional(),
        cisco_cwa: WlanCiscoCwaSchema.exactOptional(),
        client_limit_down: z.int().meta({ description: 'kbps' }).exactOptional(),
        client_limit_down_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if downlink limiting per-client is enabled' })
          .exactOptional(),
        client_limit_up: z.int().meta({ description: 'kbps' }).exactOptional(),
        client_limit_up_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if uplink limiting per-client is enabled' })
          .exactOptional(),
        coa_servers: z
          .array(CoaServerSchema)
          .nullable()
          .meta({ description: 'list of COA (change of authorization) servers, optional' })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        disable_11ax: z
          .boolean()
          .default(false)
          .meta({ description: 'some old WLAN drivers may not be compatible' })
          .exactOptional(),
        disable_ht_vht_rates: z
          .boolean()
          .default(false)
          .meta({ description: 'to disable ht or vht rates' })
          .exactOptional(),
        disable_uapsd: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable U-APSD' })
          .exactOptional(),
        disable_v1_roam_notify: z
          .boolean()
          .default(true)
          .meta({ description: 'disable sending v2 roam notification messages' })
          .exactOptional(),
        disable_v2_roam_notify: z
          .boolean()
          .default(false)
          .meta({ description: 'disable sending v2 roam notification messages' })
          .exactOptional(),
        disable_wmm: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable WMM' })
          .exactOptional(),
        dns_server_rewrite: z
          .object({
            enabled: z.boolean().exactOptional(),
            radius_groups: z
              .object({})
              .meta({
                description: 'map between radius_group and the desired DNS server (IPv4 only)',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
          })
          .exactOptional(),
        dtim: z.int().default(2).exactOptional(),
        dynamic_psk: z
          .object({
            default_psk: z
              .string()
              .min(8)
              .max(63)
              .meta({
                description: 'default PSK to use if cloud WLC is not available, 8-63 characters',
              })
              .exactOptional(),
            default_vlan_id: z.int().nullable().exactOptional(),
            enabled: z.boolean().exactOptional(),
            source: z.enum(['radius', 'cloud_psks']).default('radius').exactOptional(),
            vlan_ids: z.array(z.int().min(1).max(4094).nullable()).exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
          })
          .exactOptional(),
        dynamic_vlan: z
          .object({
            default_vlan_id: z
              .int()
              .min(1)
              .max(4094)
              .nullable()
              .default(999)
              .meta({ description: 'vlan_id to use when there’s no match from RADIUS' })
              .exactOptional(),
            enabled: z
              .boolean()
              .default(false)
              .meta({ description: 'whether to enable dynamic vlan' })
              .exactOptional(),
            local_vlan_ids: z
              .array(z.int().min(1).max(4094).nullable())
              .meta({ description: 'vlan_ids to be locally bridged' })
              .exactOptional(),
            type: z
              .enum(['standard', 'airespace-interface-name'])
              .nullable()
              .meta({
                description:
                  'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
              })
              .exactOptional(),
            vlans: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'for 802.1x' })
          .exactOptional(),
        enable_local_keycaching: z
          .boolean()
          .default(false)
          .meta({ description: 'enable AP-AP keycaching via multicast' })
          .exactOptional(),
        enable_wireless_bridging: z
          .boolean()
          .meta({
            description:
              'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'if this wlan is enabled' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        hide_ssid: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to hide SSID in beacon' })
          .exactOptional(),
        hostname_ie: z
          .boolean()
          .default(false)
          .meta({ description: 'include hostname inside IE in AP beacons / probe responses' })
          .exactOptional(),
        hotspot20: WlanHotspot20Schema.exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        interface: z
          .enum(['all', 'eth0', 'eth1', 'eth2', 'eth3', 'wxtunnel', 'mxtunnel', 'site_mxedge'])
          .default('all')
          .meta({ description: 'where this WLAN will be connected to' })
          .exactOptional(),
        isolation: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to allow clients to talk to each other' })
          .exactOptional(),
        l2_isolation: z
          .boolean()
          .default(false)
          .meta({
            description:
              'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
          })
          .exactOptional(),
        legacy_overds: z
          .boolean()
          .meta({
            description:
              'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
          })
          .exactOptional(),
        limit_bcast: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
          })
          .exactOptional(),
        limit_probe_response: z
          .boolean()
          .meta({ description: 'limit probe response base on some heuristic rules' })
          .exactOptional(),
        max_idletime: z
          .int()
          .min(60)
          .max(86400)
          .default(1800)
          .meta({ description: 'max idle time in seconds' })
          .exactOptional(),
        mist_nac: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description:
                  'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
              })
              .exactOptional(),
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mxtunnel: z
          .object({})
          .meta({
            description:
              'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
          })
          .exactOptional(),
        mxtunnel_id: z
          .uuid()
          .nullable()
          .meta({ description: 'when `interface`=`mxtunnel`, id of the Mist Tunnel' })
          .exactOptional(),
        mxtunnel_name: z
          .string()
          .nullable()
          .default('default')
          .meta({
            description:
              'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
          })
          .exactOptional(),
        no_static_dns: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to only allow client to use DNS that we’ve learned from DHCP response',
          })
          .exactOptional(),
        no_static_ip: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to only allow client that we’ve learned from DHCP exchange to talk',
          })
          .exactOptional(),
        portal: WlanPortalSchema.exactOptional(),
        portal_allowed_hostnames: z
          .array(z.string())
          .meta({ description: 'list of hostnames without http(s):// (matched by substring)' })
          .exactOptional(),
        portal_allowed_subnets: z
          .array(z.string())
          .meta({ description: 'list of CIDRs' })
          .exactOptional(),
        portal_api_secret: z
          .string()
          .nullable()
          .meta({
            description:
              'api secret (auto-generated) that can be used to sign guest authorization requests',
          })
          .exactOptional(),
        portal_denied_hostnames: z
          .array(z.string())
          .meta({
            description:
              'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
          })
          .exactOptional(),
        portal_image: z
          .url()
          .nullable()
          .meta({ description: 'Url of portal background image' })
          .exactOptional(),
        portal_sso_url: z.string().nullable().exactOptional(),
        portal_template_url: z
          .string()
          .nullable()
          .meta({
            description:
              'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
          })
          .exactOptional(),
        qos: z
          .object({
            class: z
              .enum(['background', 'best_effort', 'video', 'voice'])
              .default('best_effort')
              .exactOptional(),
            overwrite: z
              .boolean()
              .default(false)
              .meta({ description: 'whether to overwrite QoS' })
              .exactOptional(),
          })
          .exactOptional(),
        radsec: RadsecSchema.exactOptional(),
        rateset: z
          .object({
            '5': WlanDataratesSchema.exactOptional(),
            '24': WlanDataratesSchema.exactOptional(),
          })
          .exactOptional(),
        roam_mode: z
          .enum(['none', 'NONE', 'OKC', '11r'])
          .nullable()
          .default('none')
          .exactOptional(),
        schedule: z
          .object({
            enabled: z.boolean().default(false).exactOptional(),
            hours: z
              .object({})
              .meta({
                description:
                  'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
              })
              .exactOptional(),
          })
          .meta({ description: 'WLAN operating schedule, default is disabled' })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        sle_excluded: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to exclude this WLAN from SLE metrics' })
          .exactOptional(),
        ssid: z.string().meta({ description: 'the name of the SSID' }),
        template_id: z.uuid().nullable().exactOptional(),
        thumbnail: z
          .url()
          .nullable()
          .meta({ description: 'Url of portal background image thumbnail' })
          .exactOptional(),
        use_eapol_v1: z
          .boolean()
          .default(false)
          .meta({
            description:
              'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
          })
          .exactOptional(),
        vlan_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if vlan tagging is enabled' })
          .exactOptional(),
        vlan_id: z.int().min(1).max(4094).nullable().exactOptional(),
        vlan_ids: z
          .array(z.int().min(1).max(4094).nullable())
          .meta({ description: 'list of VLAN ids' })
          .exactOptional(),
        vlan_pooling: z
          .boolean()
          .default(false)
          .meta({
            description:
              'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
          })
          .exactOptional(),
        wlan_limit_down: z.int().meta({ description: 'kbps' }).exactOptional(),
        wlan_limit_down_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if downlink limiting for whole wlan is enabled' })
          .exactOptional(),
        wlan_limit_up: z.int().meta({ description: 'kbps' }).exactOptional(),
        wlan_limit_up_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if uplink limiting for whole wlan is enabled' })
          .exactOptional(),
        wxtag_ids: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'list of wxtag_ids' })
          .exactOptional(),
        wxtunnel_id: z
          .string()
          .nullable()
          .meta({ description: 'when `interface`=`wxtunnel`, id of the WXLAN Tunnel' })
          .exactOptional(),
        wxtunnel_remote_id: z
          .string()
          .nullable()
          .meta({ description: 'when `interface`=`wxtunnel`, remote tunnel identifier' })
          .exactOptional(),
      }),
    )
    .output(WlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdWlansWlanId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdWlansWlanIdPortalImage: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdWlansWlanIdPortalImage: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdWlansWlanIdPortalTemplate: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        accessCodeAlternateEmail: z
          .string()
          .meta({ description: '“Please provide valid alternate email”' })
          .exactOptional(),
        alignment: z
          .string()
          .meta({ description: 'defines alignment on portal. “left” is default.' })
          .exactOptional(),
        authButtonAmazon: z
          .string()
          .meta({ description: 'label for Amazon auth button' })
          .exactOptional(),
        authButtonAzure: z
          .string()
          .meta({ description: 'label for Azure auth button' })
          .exactOptional(),
        authButtonEmail: z
          .string()
          .meta({ description: 'label for Email auth button' })
          .exactOptional(),
        authButtonFacebook: z
          .string()
          .meta({ description: 'label for Facebook auth button' })
          .exactOptional(),
        authButtonGoogle: z
          .string()
          .meta({ description: 'label for Google auth button' })
          .exactOptional(),
        authButtonMicrosoft: z
          .string()
          .meta({ description: 'label for Microsoft auth button' })
          .exactOptional(),
        authButtonPassphrase: z
          .string()
          .meta({ description: 'label for passphrase auth button' })
          .exactOptional(),
        authButtonSms: z
          .string()
          .meta({ description: 'label for SMS auth button' })
          .exactOptional(),
        authButtonSponsor: z
          .string()
          .meta({ description: 'label for Sponsor auth button' })
          .exactOptional(),
        authLabel: z.string().meta({ description: '“Connect to WiFi with”' }).exactOptional(),
        backLink: z
          .string()
          .meta({ description: 'label of the link to go back to /logon' })
          .exactOptional(),
        color: z.string().meta({ description: '“#1074bc”' }).exactOptional(),
        colorDark: z.string().meta({ description: '“#0b5183”' }).exactOptional(),
        colorLight: z.string().meta({ description: '“#3589c6”' }).exactOptional(),
        company: z
          .boolean()
          .default(false)
          .meta({ description: 'whether company field is required' })
          .exactOptional(),
        companyError: z
          .string()
          .meta({ description: 'error message when company not provided' })
          .exactOptional(),
        companyLabel: z.string().meta({ description: 'label of company field' }).exactOptional(),
        email: z
          .boolean()
          .default(false)
          .meta({ description: 'whether email field is required' })
          .exactOptional(),
        emailAccessDomainError: z
          .string()
          .meta({
            description:
              'error message when a user has valid social login but doesn’t match specified email domains.',
          })
          .exactOptional(),
        emailCancel: z
          .string()
          .meta({ description: 'Label for cancel confirmation code submission using email auth' })
          .exactOptional(),
        emailCodeCancel: z.string().exactOptional(),
        emailCodeError: z
          .string()
          .meta({ description: '“Please provide valid alternate email”' })
          .exactOptional(),
        emailCodeFieldLabel: z
          .string()
          .meta({ description: '“Confirmation Code”' })
          .exactOptional(),
        emailCodeMessage: z
          .string()
          .meta({ description: '“Enter the access number that was sent to your email address.”' })
          .exactOptional(),
        emailCodeSubmit: z.string().meta({ description: '“Sign In' }).exactOptional(),
        emailCodeTitle: z.string().meta({ description: '“Access Code”' }).exactOptional(),
        emailError: z
          .string()
          .meta({ description: 'error message when email not provided' })
          .exactOptional(),
        emailFieldLabel: z
          .string()
          .meta({ description: '“Enter your email address”' })
          .exactOptional(),
        emailLabel: z.string().meta({ description: 'label of email field' }).exactOptional(),
        emailMessage: z
          .string()
          .meta({
            description:
              '“We will email you an authentication code which you can use to connect to the WiFi network.”',
          })
          .exactOptional(),
        emailSubmit: z
          .string()
          .meta({ description: 'Label for confirmation code submit button using email auth' })
          .exactOptional(),
        emailTitle: z.string().meta({ description: '“Sign in with Email”' }).exactOptional(),
        field1: z.boolean().meta({ description: 'whether to ask field1' }).exactOptional(),
        field1Error: z
          .string()
          .meta({ description: 'error message when field1 not provided' })
          .exactOptional(),
        field1Label: z.string().meta({ description: 'label of field1' }).exactOptional(),
        field1Required: z
          .boolean()
          .meta({ description: 'whether field1 is required field' })
          .exactOptional(),
        field2: z.boolean().meta({ description: 'whether to ask field2' }).exactOptional(),
        field2Error: z
          .string()
          .meta({ description: 'error message when field2 not provided' })
          .exactOptional(),
        field2Label: z.string().meta({ description: 'label of field2' }).exactOptional(),
        field2Required: z
          .boolean()
          .meta({ description: 'whether field2 is required field' })
          .exactOptional(),
        field3: z.boolean().meta({ description: 'whether to ask field3' }).exactOptional(),
        field3Error: z
          .string()
          .meta({ description: 'error message when field3 not provided' })
          .exactOptional(),
        field3Label: z.string().meta({ description: 'label of field3' }).exactOptional(),
        field3Required: z
          .boolean()
          .meta({ description: 'whether field3 is required field' })
          .exactOptional(),
        field4: z.boolean().meta({ description: 'whether to ask field4' }).exactOptional(),
        field4Error: z
          .string()
          .meta({ description: 'error message when field4 not provided' })
          .exactOptional(),
        field4Label: z.string().meta({ description: 'label of field4' }).exactOptional(),
        field4Required: z
          .boolean()
          .meta({ description: 'whether field4 is required field' })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: '“Please enjoy the complimentary Wifi”' })
          .exactOptional(),
        name: z
          .boolean()
          .default(false)
          .meta({ description: 'whether name field is required' })
          .exactOptional(),
        nameError: z
          .string()
          .meta({ description: 'error message when name not provided' })
          .exactOptional(),
        nameLabel: z.string().meta({ description: 'label of name field' }).exactOptional(),
        optout: z
          .boolean()
          .meta({ description: 'whether to display “Do Not Store My Personal Information”' })
          .exactOptional(),
        optoutLabel: z
          .string()
          .meta({ description: 'label for “Do Not Store My Personal Information”' })
          .exactOptional(),
        pageTitle: z.string().meta({ description: '“Welcome”' }),
        passphraseCancel: z.string().meta({ description: '“Cancel”' }).exactOptional(),
        passphraseError: z
          .string()
          .meta({ description: 'error message when invalid passphrase is provided' })
          .exactOptional(),
        passphraseLabel: z.string().meta({ description: 'Passphrase' }).exactOptional(),
        passphraseMessage: z
          .string()
          .meta({ description: '“Login using passphrase”' })
          .exactOptional(),
        passphraseSubmit: z.string().meta({ description: '“Sign in”' }).exactOptional(),
        passphraseTitle: z
          .string()
          .meta({ description: 'Title for passphrase details page' })
          .exactOptional(),
        poweredBy: z
          .boolean()
          .default(true)
          .meta({ description: 'whether to show “Powered by Mist”' })
          .exactOptional(),
        requiredFieldLabel: z
          .string()
          .meta({ description: 'label to denote required field' })
          .exactOptional(),
        signInLabel: z
          .string()
          .meta({ description: 'label of the button to /signin' })
          .exactOptional(),
        smsCarrierDefault: z.string().meta({ description: '“Please Select”' }).exactOptional(),
        smsCarrierError: z
          .string()
          .meta({ description: '“Please select a mobile carrier”' })
          .exactOptional(),
        smsCarrierFieldLabel: z
          .string()
          .meta({ description: 'label for mobile carrier drop-down list' })
          .exactOptional(),
        smsCodeCancel: z
          .string()
          .meta({ description: 'Label for cancel confirmation code submission' })
          .exactOptional(),
        smsCodeError: z
          .string()
          .meta({ description: 'error message when confirmation code is invalid' })
          .exactOptional(),
        smsCodeFieldLabel: z.string().meta({ description: '“Confirmation Code”' }).exactOptional(),
        smsCodeMessage: z
          .string()
          .meta({ description: '“Enter the confirmation code”' })
          .exactOptional(),
        smsCodeSubmit: z
          .string()
          .meta({ description: 'Label for confirmation code submit button' })
          .exactOptional(),
        smsCodeTitle: z.string().meta({ description: '“Access Code”' }).exactOptional(),
        smsCountryFieldLabel: z.string().meta({ description: '“Country Code”' }).exactOptional(),
        smsCountryFormat: z.string().meta({ description: '“+1”' }).exactOptional(),
        smsHaveAccessCode: z
          .string()
          .meta({ description: 'Label for checkbox to specify that the user has access code' })
          .exactOptional(),
        smsMessageFormat: z
          .string()
          .meta({
            description:
              'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
          })
          .exactOptional(),
        smsNumberCancel: z
          .string()
          .meta({ description: 'label for canceling mobile details for SMS auth' })
          .exactOptional(),
        smsNumberError: z.string().meta({ description: '“Invalid Mobile Number”' }).exactOptional(),
        smsNumberFieldLabel: z
          .string()
          .meta({ description: 'label for field to provide mobile number' })
          .exactOptional(),
        smsNumberFormat: z
          .string()
          .meta({ description: '“2125551212 (digits only)”' })
          .exactOptional(),
        smsNumberMessage: z
          .string()
          .meta({
            description:
              '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
          })
          .exactOptional(),
        smsNumberSubmit: z
          .string()
          .meta({ description: 'label for submit button for code generation' })
          .exactOptional(),
        smsNumberTitle: z
          .string()
          .meta({ description: 'Title for phone number details' })
          .exactOptional(),
        smsUsernameFormat: z.string().meta({ description: '“username”' }).exactOptional(),
        smsValidityDuration: z
          .int()
          .meta({
            description: 'how long confirmation code should be considered valid (in minutes)',
          })
          .exactOptional(),
        sponsorBackLink: z
          .string()
          .meta({ description: '“Go back and edit request form”' })
          .exactOptional(),
        sponsorCancel: z.string().meta({ description: '“Cancel”' }).exactOptional(),
        sponsorEmail: z.string().meta({ description: 'label for Sponsor Email' }).exactOptional(),
        sponsorEmailError: z
          .string()
          .meta({ description: '“Please provide valid sponsor email”' })
          .exactOptional(),
        sponsorEmailTemplate: z
          .string()
          .meta({
            description:
              'html template to replace/override default sponsor email template\n\nSponsor Email Template supports following template variables: \n * `approve_url`: Renders URL to approve the request; optionally &minutes=N query param can be appended to change the Authorization period of the guest, where N is a valid integer denoting number of minutes a guest remains authorized\n * `deny_url`: Renders URL to reject the request\n * `guest_email`: Renders Email ID of the guest\n * `guest_name`: Renders Name of the guest\n * `field1`: Renders value of the Custom Field 1\n * `field2`: Renders value of the Custom Field 2\n * `sponsor_link_validity_duration`: Renders validity time of the request (i.e. Approve/Deny URL)\n * `auth_expire_minutes`: Renders Wlan-level configured Guest Authorization Expiration time period (in minutes), If not configured then default (1 day in minutes)\n',
          })
          .exactOptional(),
        sponsorInfoApproved: z
          .string()
          .meta({ description: '“Your request was approved by”' })
          .exactOptional(),
        sponsorInfoDenied: z
          .string()
          .meta({ description: '“Your request was denied by”' })
          .exactOptional(),
        sponsorInfoPending: z
          .string()
          .meta({ description: '“Your notification has been sent to”' })
          .exactOptional(),
        sponsorName: z.string().meta({ description: 'label for Sponsor Name' }).exactOptional(),
        sponsorNameError: z
          .string()
          .meta({ description: '“Please provide sponsor’s name”' })
          .exactOptional(),
        sponsorNotePending: z
          .string()
          .meta({ description: '“Please wait for them to acknowledge.”' })
          .exactOptional(),
        sponsorRequestAccess: z
          .string()
          .meta({
            description:
              '‘submit button label request Wifi Access and notify sponsor about guest request',
          })
          .exactOptional(),
        sponsorSelectEmail: z.string().meta({ description: '“Select Sponsor”' }).exactOptional(),
        sponsorStatusApproved: z
          .string()
          .meta({ description: 'text to display if sponsor approves request' })
          .exactOptional(),
        sponsorStatusDenied: z
          .string()
          .meta({ description: 'text to display when sponsor denies request' })
          .exactOptional(),
        sponsorStatusPending: z
          .string()
          .meta({ description: 'text to display if request is still pending' })
          .exactOptional(),
        sponsorSubmit: z
          .string()
          .meta({ description: 'submit button label to notify sponsor about guest request' })
          .exactOptional(),
        sponsorsError: z
          .string()
          .meta({ description: '“Please select a sponsor”' })
          .exactOptional(),
        sponsorsInfoApproved: z
          .string()
          .meta({ description: '“Your request was approved”' })
          .exactOptional(),
        sponsorsInfoDenied: z
          .string()
          .meta({ description: '“Your request was denied”' })
          .exactOptional(),
        sponsorsInfoPending: z
          .string()
          .meta({ description: '“Your notification has been sent to the sponsors”' })
          .exactOptional(),
        tos: z.boolean().default(true).exactOptional(),
        tosAcceptLabel: z
          .string()
          .meta({ description: 'prefix of the label of the link to go to /tos' })
          .exactOptional(),
        tosError: z
          .string()
          .meta({ description: 'error message when tos not accepted' })
          .exactOptional(),
        tosLink: z
          .string()
          .meta({ description: 'label of the link to go to /tos' })
          .exactOptional(),
        tosText: z.string().meta({ description: 'text of the Terms of Service' }).exactOptional(),
      }),
    )
    .output(PortalTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxrules: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(WxlanRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdWxrules: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        action: z
          .enum(['allow', 'block'])
          .meta({ description: 'type of action, allow / block' })
          .exactOptional(),
        blocked_apps: z
          .array(z.string())
          .meta({
            description:
              'blocked apps (always blocking, ignoring action), the key of Get Application List',
          })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        dst_allow_wxtags: z
          .array(z.string())
          .meta({ description: 'tag list to indicate these tags are allowed access' })
          .exactOptional(),
        dst_deny_wxtags: z
          .array(z.string())
          .meta({ description: 'tag list to indicate these tags are blocked access' })
          .exactOptional(),
        enabled: z.boolean().default(true).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        order: z
          .number()
          .meta({
            description:
              'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
          }),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        src_wxtags: z
          .array(z.string())
          .meta({ description: 'tag list to determine if this rule would match' }),
      }),
    )
    .output(WxlanRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxrulesDerived: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(WxlanRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxrulesWxrulesId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(WxlanRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdWxrulesWxrulesId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        action: z
          .enum(['allow', 'block'])
          .meta({ description: 'type of action, allow / block' })
          .exactOptional(),
        blocked_apps: z
          .array(z.string())
          .meta({
            description:
              'blocked apps (always blocking, ignoring action), the key of Get Application List',
          })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        dst_allow_wxtags: z
          .array(z.string())
          .meta({ description: 'tag list to indicate these tags are allowed access' })
          .exactOptional(),
        dst_deny_wxtags: z
          .array(z.string())
          .meta({ description: 'tag list to indicate these tags are blocked access' })
          .exactOptional(),
        enabled: z.boolean().default(true).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        order: z
          .number()
          .meta({
            description:
              'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
          }),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        src_wxtags: z
          .array(z.string())
          .meta({ description: 'tag list to determine if this rule would match' }),
      }),
    )
    .output(WxlanRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdWxrulesWxrulesId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxtags: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(WxlanTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdWxtags: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        last_ips: z.array(z.string()).exactOptional(),
        mac: z.string().nullable().exactOptional(),
        match: z
          .enum([
            'ap_id',
            'app',
            'asset_mac',
            'client_mac',
            'hostname',
            'ip_range_subnet',
            'port',
            'radius_attr',
            'radius_group',
            'radius_username',
            'wlan_id',
            'psk_name',
            'psk_rule',
          ])
          .nullable()
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name' }),
        op: z.enum(['in', 'not_in']).default('in').exactOptional(),
        resource_mac: z.string().nullable().exactOptional(),
        services: z.array(z.string()).exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        specs: z
          .array(
            z.object({
              port_range: z
                .string()
                .default('0')
                .meta({ description: 'matched dst port, "0" means any' })
                .exactOptional(),
              protocol: z
                .string()
                .default('any')
                .meta({
                  description:
                    'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
                })
                .exactOptional(),
              subnets: z
                .array(z.string())
                .default(['0.0.0.0/0'])
                .meta({ description: 'matched dst subnet' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        subnet: z.string().exactOptional(),
        type: z.enum(['match', 'client', 'resource', 'subnet', 'spec']),
        values: z
          .array(z.string())
          .meta({ description: 'list of values to match' })
          .exactOptional(),
      }),
    )
    .output(WxlanTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxtagsApps: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(z.object({ group: z.string(), key: z.string(), name: z.string() }))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxtagsWxtagId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(WxlanTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdWxtagsWxtagId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        last_ips: z.array(z.string()).exactOptional(),
        mac: z.string().nullable().exactOptional(),
        match: z
          .enum([
            'ap_id',
            'app',
            'asset_mac',
            'client_mac',
            'hostname',
            'ip_range_subnet',
            'port',
            'radius_attr',
            'radius_group',
            'radius_username',
            'wlan_id',
            'psk_name',
            'psk_rule',
          ])
          .nullable()
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name' }),
        op: z.enum(['in', 'not_in']).default('in').exactOptional(),
        resource_mac: z.string().nullable().exactOptional(),
        services: z.array(z.string()).exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        specs: z
          .array(
            z.object({
              port_range: z
                .string()
                .default('0')
                .meta({ description: 'matched dst port, "0" means any' })
                .exactOptional(),
              protocol: z
                .string()
                .default('any')
                .meta({
                  description:
                    'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
                })
                .exactOptional(),
              subnets: z
                .array(z.string())
                .default(['0.0.0.0/0'])
                .meta({ description: 'matched dst subnet' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        subnet: z.string().exactOptional(),
        type: z.enum(['match', 'client', 'resource', 'subnet', 'spec']),
        values: z
          .array(z.string())
          .meta({ description: 'list of values to match' })
          .exactOptional(),
      }),
    )
    .output(WxlanTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdWxtagsWxtagId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxtagsWxtagIdClients: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(
      z
        .array(z.object({ mac: z.string(), since: z.number() }))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxtunnels: t.procedure
    .input(
      z.object({ org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(WxlanTunnelSchema).min(0))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrgsOrgIdWxtunnels: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        dmvpn: z
          .object({
            enabled: z
              .boolean()
              .default(false)
              .meta({ description: 'whether DMVPN is enabled' })
              .exactOptional(),
            holding_time: z
              .int()
              .meta({
                description:
                  'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
              })
              .exactOptional(),
            host_routes: z
              .array(z.string())
              .meta({
                description:
                  'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
              })
              .exactOptional(),
          })
          .meta({ description: 'Dynamic Multipoint VPN configurations' })
          .exactOptional(),
        for_mgmt: z
          .boolean()
          .default(false)
          .meta({
            description:
              'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
          })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        hello_interval: z
          .int()
          .min(1)
          .max(300)
          .default(60)
          .meta({
            description:
              'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
          })
          .exactOptional(),
        hello_retries: z.int().min(2).max(30).default(7).exactOptional(),
        hostname: z
          .string()
          .meta({
            description:
              'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        ipsec: z
          .object({
            enabled: z
              .boolean()
              .default(false)
              .meta({ description: 'whether ipsec is enabled, requires DMVPN be enabled' })
              .exactOptional(),
            psk: z.string().meta({ description: 'ipsec pre-shared key' }),
          })
          .meta({ description: 'IPSec-related configurations; requires DMVPN be enabled' })
          .exactOptional(),
        is_static: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        mtu: z
          .int()
          .min(0)
          .max(1500)
          .default(0)
          .meta({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the tunnel' }),
        peers: z
          .array(z.string())
          .meta({ description: 'list of remote peers’ IP or hostname' })
          .exactOptional(),
        router_id: z
          .string()
          .meta({
            description:
              'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
          })
          .exactOptional(),
        secret: z.string().meta({ description: 'secret, ‘’ if no auth is used' }).exactOptional(),
        sessions: z
          .array(
            z.object({
              ap_as_session_id: z
                .string()
                .meta({
                  description:
                    'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
                })
                .exactOptional(),
              comment: z
                .string()
                .meta({ description: 'optional, user-specified string for display purpose' })
                .exactOptional(),
              enable_cookie: z.boolean().exactOptional(),
              ethertype: z.enum(['ethernet', 'vlan']).exactOptional(),
              local_session_id: z
                .int()
                .min(1)
                .max(4294967295)
                .meta({ description: '1-4294967295' })
                .exactOptional(),
              'pseudo_802.1ad_enabled': z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
                })
                .exactOptional(),
              remote_id: z
                .string()
                .meta({
                  description: 'remote-id of the session, has to be unique in the same tunnel',
                })
                .exactOptional(),
              remote_session_id: z
                .int()
                .min(1)
                .max(4294967295)
                .meta({ description: '1-4294967295' })
                .exactOptional(),
              use_ap_as_session_ids: z
                .boolean()
                .default(false)
                .meta({
                  description: 'whether to use AP (last 4 bytes of MAC currently) as session ids',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
          })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        udp_port: z.int().meta({ description: 'udp port if `use_udp`==`true`' }).exactOptional(),
        use_udp: z
          .boolean()
          .default(false)
          .meta({
            description: 'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
          })
          .exactOptional(),
      }),
    )
    .output(WxlanTunnelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrgsOrgIdWxtunnelsWxtunnelId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(WxlanTunnelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrgsOrgIdWxtunnelsWxtunnelId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        dmvpn: z
          .object({
            enabled: z
              .boolean()
              .default(false)
              .meta({ description: 'whether DMVPN is enabled' })
              .exactOptional(),
            holding_time: z
              .int()
              .meta({
                description:
                  'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
              })
              .exactOptional(),
            host_routes: z
              .array(z.string())
              .meta({
                description:
                  'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
              })
              .exactOptional(),
          })
          .meta({ description: 'Dynamic Multipoint VPN configurations' })
          .exactOptional(),
        for_mgmt: z
          .boolean()
          .default(false)
          .meta({
            description:
              'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
          })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        hello_interval: z
          .int()
          .min(1)
          .max(300)
          .default(60)
          .meta({
            description:
              'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
          })
          .exactOptional(),
        hello_retries: z.int().min(2).max(30).default(7).exactOptional(),
        hostname: z
          .string()
          .meta({
            description:
              'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        ipsec: z
          .object({
            enabled: z
              .boolean()
              .default(false)
              .meta({ description: 'whether ipsec is enabled, requires DMVPN be enabled' })
              .exactOptional(),
            psk: z.string().meta({ description: 'ipsec pre-shared key' }),
          })
          .meta({ description: 'IPSec-related configurations; requires DMVPN be enabled' })
          .exactOptional(),
        is_static: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        mtu: z
          .int()
          .min(0)
          .max(1500)
          .default(0)
          .meta({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the tunnel' }),
        peers: z
          .array(z.string())
          .meta({ description: 'list of remote peers’ IP or hostname' })
          .exactOptional(),
        router_id: z
          .string()
          .meta({
            description:
              'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
          })
          .exactOptional(),
        secret: z.string().meta({ description: 'secret, ‘’ if no auth is used' }).exactOptional(),
        sessions: z
          .array(
            z.object({
              ap_as_session_id: z
                .string()
                .meta({
                  description:
                    'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
                })
                .exactOptional(),
              comment: z
                .string()
                .meta({ description: 'optional, user-specified string for display purpose' })
                .exactOptional(),
              enable_cookie: z.boolean().exactOptional(),
              ethertype: z.enum(['ethernet', 'vlan']).exactOptional(),
              local_session_id: z
                .int()
                .min(1)
                .max(4294967295)
                .meta({ description: '1-4294967295' })
                .exactOptional(),
              'pseudo_802.1ad_enabled': z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
                })
                .exactOptional(),
              remote_id: z
                .string()
                .meta({
                  description: 'remote-id of the session, has to be unique in the same tunnel',
                })
                .exactOptional(),
              remote_session_id: z
                .int()
                .min(1)
                .max(4294967295)
                .meta({ description: '1-4294967295' })
                .exactOptional(),
              use_ap_as_session_ids: z
                .boolean()
                .default(false)
                .meta({
                  description: 'whether to use AP (last 4 bytes of MAC currently) as session ids',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
          })
          .exactOptional(),
        site_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        udp_port: z.int().meta({ description: 'udp port if `use_udp`==`true`' }).exactOptional(),
        use_udp: z
          .boolean()
          .default(false)
          .meta({
            description: 'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
          })
          .exactOptional(),
      }),
    )
    .output(WxlanTunnelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrgsOrgIdWxtunnelsWxtunnelId: t.procedure
    .input(
      z.object({
        org_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Recover: t.procedure
    .input(z.object({ email: z.string(), recaptcha: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecoverVerifyToken: t.procedure
    .input(z.object({ token: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Register: t.procedure
    .input(
      z.object({
        account_only: z
          .boolean()
          .default(false)
          .meta({ description: 'skip creating initial setup if true' })
          .exactOptional(),
        allow_mist: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to allow Mist to look at this org' })
          .exactOptional(),
        email: z.string(),
        first_name: z.string(),
        invite_code: z.string().meta({ description: 'required initially' }).exactOptional(),
        last_name: z.string(),
        org_name: z.string(),
        password: z.string(),
        recaptcha: z.string(),
        referer_invite_token: z
          .string()
          .meta({ description: 'the invite token to apply after account creation' })
          .exactOptional(),
        return_to: z
          .string()
          .meta({ description: 'the url the user should be redirected back to' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RegisterVerifyToken: t.procedure
    .input(z.object({ token: z.string() }))
    .output(
      z.object({
        detail: z.string().exactOptional(),
        invite_not_applied: z.boolean().exactOptional(),
        min_length: z.int().exactOptional(),
        return_to: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Self: t.procedure.output(AdminSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1Self: t.procedure
    .input(AdminSchema)
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Self: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SelfApitokens: t.procedure.output(z.array(ApitokenSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SelfApitokens: t.procedure
    .input(z.object({ name: z.string().exactOptional() }))
    .output(ApitokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SelfApitokensApitokenId: t.procedure
    .input(z.object({ apitoken_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SelfLogs: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        page: z.int(),
        results: z
          .array(
            z.object({
              admin_id: z.uuid(),
              admin_name: z.string(),
              after: z
                .object({ auth: z.object({ type: z.string() }) })
                .meta({ description: 'field values after the change' })
                .exactOptional(),
              before: z
                .object({ auth: z.object({ type: z.string() }) })
                .meta({ description: 'field values prior to the change' })
                .exactOptional(),
              for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
              id: z.uuid(),
              message: z.string(),
              org_id: z.uuid(),
              site_id: z.uuid(),
              timestamp: z.number(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SelfOauthProvider: t.procedure
    .input(
      z.object({
        provider: z.string(),
        forward: z
          .string()
          .meta({ examples: ['http://manage.mist.com/oauth/callback.html'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ authorization_url: z.string(), linked: z.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SelfOauthProvider: t.procedure
    .input(z.object({ provider: z.string(), code: z.string() }))
    .output(z.object({ action: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SelfSubscriptions: t.procedure
    .output(
      z
        .array(z.object({ org_id: z.uuid() }))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SelfTwoFactorToken: t.procedure
    .input(z.object({ by: z.literal('qrcode').default('qrcode').exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SelfTwoFactorVerify: t.procedure
    .input(z.object({ two_factor: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SelfUpdate: t.procedure
    .input(ModelObjectEmailSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SelfUpdateVerifyToken: t.procedure
    .input(z.object({ token: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteId: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        '': z.uuid().meta({ description: 'Site Template ID' }).exactOptional(),
        address: z
          .string()
          .meta({
            description: 'full address of the site',
            examples: ['1601 S. Deanza Blvd., Cupertino, CA, 95014'],
          })
          .exactOptional(),
        alarmtemplate_id: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Alarm Template ID, this takes precedence over the Org-level alarmtemplate_id',
            examples: ['684dfc5c-fe77-2290-eb1d-ef3d677fe168'],
          })
          .exactOptional(),
        aptemplate_id: z
          .string()
          .meta({
            description: 'AP Template ID, used by APs',
            examples: ['16bdf952-ade2-4491-80b0-85ce506c760b'],
          })
          .exactOptional(),
        country_code: z
          .string()
          .meta({
            description: 'country code for the site (for AP config generation), in two-character',
            examples: ['US'],
          })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        gatewaytemplate_id: z
          .uuid()
          .nullable()
          .meta({
            description: 'Gateway Template ID, used by gateways',
            examples: ['6f9b2e75-9b2f-b5ae-81e3-e14c76f1a90f'],
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        latlng: z
          .object({
            lat: z
              .number()
              .meta({ description: 'latitude', examples: [37.295833] })
              .exactOptional(),
            lng: z
              .number()
              .meta({ description: 'longitude', examples: [-122.032946] })
              .exactOptional(),
          })
          .meta({ description: 'site location' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ examples: ['Mist Office'] }),
        networktemplate_id: z
          .uuid()
          .nullable()
          .meta({
            description: 'Network Template ID, this takes precedence over Site Settings',
            examples: ['12ae9bd2-e0ab-107b-72e8-a7a005565ec2'],
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({ description: 'optional, any notes about the site' })
          .exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        rftemplate_id: z
          .uuid()
          .nullable()
          .meta({
            description: 'RF Template ID, this takes precedence over Site Settings',
            examples: ['bb8a9017-1e36-5d6c-6f2b-551abe8a76a2'],
          })
          .exactOptional(),
        secpolicy_id: z
          .uuid()
          .nullable()
          .meta({ description: 'SecPolicy ID', examples: ['3bcd0beb-5d0a-4cbd-92c1-14aea91e98ef'] })
          .exactOptional(),
        sitegroup_ids: z
          .array(z.uuid())
          .meta({ description: 'sitegroups this site belongs to' })
          .exactOptional(),
        timezone: z
          .string()
          .meta({ description: 'Timezone the site is at', examples: ['America/Los_Angeles'] })
          .exactOptional(),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteId: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAlarmsAck: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarm_ids: z.array(z.uuid()),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAlarmsAckAll: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAlarmsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.enum(['type', 'acked', 'severity', 'group']).default('type').exactOptional(),
        ack_admin_name: z.string().exactOptional(),
        acked: z.boolean().exactOptional(),
        type: z.string().exactOptional(),
        severity: z.string().exactOptional(),
        group: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAlarmsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        type: z.string().exactOptional(),
        ack_admin_name: z.string().exactOptional(),
        acked: z.boolean().exactOptional(),
        severity: z.string().exactOptional(),
        group: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(AlarmSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAlarmsUnack: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarm_ids: z.array(z.uuid()),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAlarmsUnackAll: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAlarmsAlarmIdAck: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarm_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAlarmsAlarmIdUnack: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        alarm_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        note: z
          .string()
          .meta({ description: 'Some text note describing the intent' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAnomalyClientClientMacMetric: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        client_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
        metric: z.string(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        page: z.int(),
        results: z
          .array(AnomalySchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAnomalyDeviceDeviceMacMetric: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        page: z.int(),
        results: z
          .array(AnomalySchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAnomalyMetric: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        page: z.int(),
        results: z
          .array(AnomalySchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdApps: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(
          z.object({ group: z.string().min(1), key: z.string().min(1), name: z.string().min(1) }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAssetfilters: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(AssetFilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAssetfilters: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ap_mac: z.string().exactOptional(),
        beam: z.int().exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        disasbled: z
          .boolean()
          .meta({ description: 'whether the asset filter is disabled' })
          .exactOptional(),
        eddystone_uid_namespace: z
          .string()
          .meta({
            description: 'eddystone uid namespace used to filter assets',
            examples: ['2818e3868dec25629ede'],
          })
          .exactOptional(),
        eddystone_url: z
          .string()
          .meta({
            description: 'eddystone url used to filter assets',
            examples: ['https://www.abc.com'],
          })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        ibeacon_major: z
          .int()
          .meta({ description: 'ibeacon major value used to filter assets', examples: [13] })
          .exactOptional(),
        ibeacon_uuid: z
          .uuid()
          .meta({
            description: 'ibeacon uuid used to filter assets',
            examples: ['f3f17139-704a-f03a-2786-0400279e37c3'],
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mfg_company_id: z
          .int()
          .meta({
            description: 'ble manufacturing-specific company-id used to filter assets',
            examples: [935],
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ examples: ['Visitor Tags'] }),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        rssi: z.int().exactOptional(),
        service_uuid: z
          .uuid()
          .meta({
            description: 'ble service data uuid used to filter assets',
            examples: ['0000fe6a-0000-1000-8000-0030459b3cfb'],
          })
          .exactOptional(),
      }),
    )
    .output(AssetFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAssetfiltersAssetfilterId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(AssetFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdAssetfiltersAssetfilterId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ap_mac: z.string().exactOptional(),
        beam: z.int().exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        disasbled: z
          .boolean()
          .meta({ description: 'whether the asset filter is disabled' })
          .exactOptional(),
        eddystone_uid_namespace: z
          .string()
          .meta({
            description: 'eddystone uid namespace used to filter assets',
            examples: ['2818e3868dec25629ede'],
          })
          .exactOptional(),
        eddystone_url: z
          .string()
          .meta({
            description: 'eddystone url used to filter assets',
            examples: ['https://www.abc.com'],
          })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        ibeacon_major: z
          .int()
          .meta({ description: 'ibeacon major value used to filter assets', examples: [13] })
          .exactOptional(),
        ibeacon_uuid: z
          .uuid()
          .meta({
            description: 'ibeacon uuid used to filter assets',
            examples: ['f3f17139-704a-f03a-2786-0400279e37c3'],
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mfg_company_id: z
          .int()
          .meta({
            description: 'ble manufacturing-specific company-id used to filter assets',
            examples: [935],
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ examples: ['Visitor Tags'] }),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        rssi: z.int().exactOptional(),
        service_uuid: z
          .uuid()
          .meta({
            description: 'ble service data uuid used to filter assets',
            examples: ['0000fe6a-0000-1000-8000-0030459b3cfb'],
          })
          .exactOptional(),
      }),
    )
    .output(AssetFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdAssetfiltersAssetfilterId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        assetfilter_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAssets: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAssets: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mac: z.string().meta({ description: 'bluetooth MAC' }),
        map_id: z.uuid().exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name / label of the device' }),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        tag_id: z.uuid().exactOptional(),
      }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdAssetsImport: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upsert: z.enum(['True', 'False']).default('False').exactOptional(),
        body: z
          .array(z.object({ mac: z.string().min(1), name: z.string().min(1) }))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: '' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdAssetsAssetId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdAssetsAssetId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mac: z.string().meta({ description: 'bluetooth MAC' }),
        map_id: z.uuid().exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name / label of the device' }),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        tag_id: z.uuid().exactOptional(),
      }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdAssetsAssetId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        asset_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdBeacons: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(BeaconSchema).min(0))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdBeacons: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        eddystone_instance: z
          .string()
          .meta({ description: 'Eddystone-UID instance (6 bytes) in hexstring format' })
          .exactOptional(),
        eddystone_namespace: z
          .string()
          .meta({ description: 'Eddystone-UID namespace (10 bytes) in hexstring format' })
          .exactOptional(),
        eddystone_url: z.string().meta({ description: 'Eddystone-URL url' }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        ibeacon_major: z.int().meta({ description: 'bluetooth tag major' }).exactOptional(),
        ibeacon_minor: z.int().meta({ description: 'bluetooth tag minor' }).exactOptional(),
        ibeacon_uuid: z.uuid().meta({ description: 'bluetooth tag UUID' }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mac: z
          .string()
          .meta({
            description:
              'optiona, MAC of the beacon, currently used only to identify battery voltage',
          })
          .exactOptional(),
        map_id: z.uuid().meta({ description: 'map where the device belongs to' }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name / label of the device' }).exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        power: z
          .int()
          .min(-12)
          .max(100)
          .default(-12)
          .meta({ description: 'in dBm' })
          .exactOptional(),
        type: z
          .enum(['ibeacon', 'eddystone-uid', 'eddystone-url'])
          .default('eddystone-uid')
          .exactOptional(),
        x: z.number().meta({ description: 'x in pixel' }).exactOptional(),
        y: z.number().meta({ description: 'y in pixel' }).exactOptional(),
      }),
    )
    .output(BeaconSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdBeaconsBeaconId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        beacon_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(BeaconSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdBeaconsBeaconId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        beacon_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        eddystone_instance: z
          .string()
          .meta({ description: 'Eddystone-UID instance (6 bytes) in hexstring format' })
          .exactOptional(),
        eddystone_namespace: z
          .string()
          .meta({ description: 'Eddystone-UID namespace (10 bytes) in hexstring format' })
          .exactOptional(),
        eddystone_url: z.string().meta({ description: 'Eddystone-URL url' }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        ibeacon_major: z.int().meta({ description: 'bluetooth tag major' }).exactOptional(),
        ibeacon_minor: z.int().meta({ description: 'bluetooth tag minor' }).exactOptional(),
        ibeacon_uuid: z.uuid().meta({ description: 'bluetooth tag UUID' }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mac: z
          .string()
          .meta({
            description:
              'optiona, MAC of the beacon, currently used only to identify battery voltage',
          })
          .exactOptional(),
        map_id: z.uuid().meta({ description: 'map where the device belongs to' }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name / label of the device' }).exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        power: z
          .int()
          .min(-12)
          .max(100)
          .default(-12)
          .meta({ description: 'in dBm' })
          .exactOptional(),
        type: z
          .enum(['ibeacon', 'eddystone-uid', 'eddystone-url'])
          .default('eddystone-uid')
          .exactOptional(),
        x: z.number().meta({ description: 'x in pixel' }).exactOptional(),
        y: z.number().meta({ description: 'y in pixel' }).exactOptional(),
      }),
    )
    .output(BeaconSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdBeaconsBeaconId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        beacon_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdCallEventsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.enum(['type', 'app']).exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdCallEventsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        type: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        app: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        results: z.array(EventCallSchema).exactOptional(),
        start: z.int().exactOptional(),
        total: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdClientsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum(['ssid', 'ap', 'ip', 'vlan', 'hostname', 'os', 'model', 'device'])
          .default('device'),
        ssid: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        vlan: z.string().exactOptional(),
        hostname: z.string().exactOptional(),
        os: z.string().exactOptional(),
        model: z.string().exactOptional(),
        device: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdClientsDisconnect: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: z
          .array(z.string())
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdClientsEventsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.enum(['type', 'proto', 'band', 'channel', 'wlan_id', 'ssid']).exactOptional(),
        type: z.string().exactOptional(),
        reason_code: z.int().exactOptional(),
        ssid: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        proto: z.enum(['b', 'g', 'n', 'ac', 'ax', 'a']).exactOptional(),
        band: z.enum(['24', '5']).exactOptional(),
        wlan_id: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdClientsEventsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        type: z.string().exactOptional(),
        reason_code: z.int().exactOptional(),
        ssid: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        proto: z.enum(['b', 'g', 'n', 'ac', 'ax', 'a']).exactOptional(),
        band: z.enum(['24', '5']).exactOptional(),
        wlan_id: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(EventsClientSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdClientsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mac: z.string().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        hostname: z.string().exactOptional(),
        device: z.string().exactOptional(),
        os: z.string().exactOptional(),
        model: z.string().exactOptional(),
        ap: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        text: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(EventsClientSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdClientsSessionsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum([
            'ssid',
            'wlan_id',
            'ap',
            'mac',
            'client_family',
            'client_manufacture',
            'client_model',
            'client_os',
          ])
          .default('mac')
          .exactOptional(),
        ap: z.string().exactOptional(),
        band: z.string().exactOptional(),
        client_family: z.string().exactOptional(),
        client_manufacture: z.string().exactOptional(),
        client_model: z.string().exactOptional(),
        client_os: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        wlan_id: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdClientsSessionsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ap: z.string().exactOptional(),
        band: z.enum(['24', '5']).exactOptional(),
        client_family: z.string().exactOptional(),
        client_manufacture: z.string().exactOptional(),
        client_model: z.string().exactOptional(),
        client_username: z.string().exactOptional(),
        client_os: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        wlan_id: z.string().exactOptional(),
        psk_id: z
          .uuid()
          .meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] })
          .exactOptional(),
        psk_name: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(
            z.object({
              ap: z.string().meta({ readOnly: true }),
              band: z.string().meta({ readOnly: true }),
              client_manufacture: z.string().meta({ readOnly: true }),
              connect: z.number().meta({ readOnly: true }),
              disconnect: z.number().meta({ readOnly: true }),
              duration: z.number().meta({ readOnly: true }),
              mac: z.string().meta({ readOnly: true }),
              org_id: z.uuid().meta({ readOnly: true }),
              site_id: z.uuid().meta({ readOnly: true }),
              ssid: z.string().meta({ readOnly: true }),
              tags: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
              timestamp: z.number(),
              wlan_id: z.uuid(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdClientsUnauthorize: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: z
          .array(z.string())
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdClientsClientMacDisconnect: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        client_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdClientsClientMacEvents: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        client_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
        type: z.enum(['b', 'g', 'n']).exactOptional(),
        proto: z.enum(['a', 'b', 'g', 'n', 'ac', 'ax']).exactOptional(),
        band: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        wlan_id: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(EventsClientSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdClientsClientMacUnauthorize: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        client_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevices: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        type: z.enum(['ap', 'switch', 'gateway', 'all']).default('ap').exactOptional(),
        name: z.string().default('').exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
      }),
    )
    .output(z.array(z.union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevices: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: z.xor([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema]).meta({
          examples: [
            {
              additional_config_cmds: ['set snmp community public'],
              deviceprofile_id: '6f4bf402-45f9-2a56-6c8b-7f83d3bc98e9',
              image1_url: 'https://url/to/image.png',
              ip_config: {
                dhcp: {
                  enabled: true,
                  ip_end: '192.167.70.200',
                  ip_start: '192.167.70.100',
                  servers: ['11.2.3.4'],
                  type: 'relay',
                },
                dns: ['8.8.8.8', '4.4.4.4'],
                dns_suffix: ['.mist.local', '.mist.com'],
                gateway: '192.168.1.1',
                ip: '192.168.1.1',
                network: 'default',
                subnet: '192.168.1.0/24',
                type: 'static',
              },
              managed: false,
              name: 'corp-a135',
              networks: {},
              ntp_servers: ['pool.ntp.org', 'time.google.com'],
              oob_ip_config: {
                ip: '192.168.50.3',
                mgmt_only: true,
                netmask: '255.255.255.0',
                network: 'mgmt',
                type: 'static',
              },
              other_ip_configs: {
                guest: { ip: '10.3.3.1', netmask: '255.255.255.0', type: 'static' },
              },
              port_config: {
                '*': { usage: 'default' },
                'ge-0/0/0': { usage: 'wan' },
                'ge-0/0/1-5': { usage: 'lan' },
              },
              port_usages: {},
              radius_config: {
                acct_interim_interval: 0,
                acct_servers: [{ host: '1.2.3.4', port: 1812, secret: 'testing123' }],
                auth_servers: [
                  { host: '1.2.3.4', port: 1812, secret: 'testing123' },
                  { host: 'radius.internal', port: 1812, secret: 'testing123' },
                ],
                auth_servers_retries: 3,
                auth_servers_timeout: 5,
              },
              vars: { RADIUS_IP1: '172.31.2.5', RADIUS_SECRET: '11s64632d' },
              wan2_ip_config: {},
            },
          ],
        }),
      }),
    )
    .output(z.xor([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesApChannels: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        country_code: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        band24_40mhz_allowed: z.boolean(),
        band24_channels: z.object({}),
        band24_enabled: z.boolean(),
        band5_channels: z.object({}),
        band5_enabled: z.boolean(),
        certified: z.boolean(),
        code: z.int(),
        dfs_ok: z.boolean(),
        key: z.string(),
        name: z.string(),
        uses: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesConfigHistoryCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesConfigHistorySearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
        mac: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(
            z.object({
              channel_24: z.int(),
              channel_5: z.int(),
              radio_macs: z.array(z.string()).exactOptional(),
              radios: z
                .array(z.object({ band: z.string(), channel: z.int() }))
                .min(1)
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
              secpolicy_violated: z.boolean(),
              ssids: z.array(z.string()).exactOptional(),
              ssids_24: z.array(z.string()).exactOptional(),
              ssids_5: z.array(z.string()).exactOptional(),
              timestamp: z.number(),
              version: z.string(),
              wlans: z
                .array(
                  z.object({
                    auth: z.string(),
                    bands: z.array(z.string()).exactOptional(),
                    id: z.uuid(),
                    ssid: z.string(),
                    vlan_ids: z.array(z.string()).exactOptional(),
                  }),
                )
                .min(1)
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum([
            'model',
            'version',
            'map_id',
            'hostname',
            'mxtunnel_status',
            'mxedge_id',
            'lldp_system_name',
            'lldp_system_desc',
            'lldp_port_id',
            'lldp_mgmt_addr',
          ])
          .default('model')
          .exactOptional(),
        hostname: z.string().exactOptional(),
        model: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        version: z.string().exactOptional(),
        mxtunnel_status: z.string().exactOptional(),
        mxedge_id: z.string().exactOptional(),
        lldp_system_name: z.string().exactOptional(),
        lldp_system_desc: z.string().exactOptional(),
        lldp_port_id: z.string().exactOptional(),
        lldp_mgmt_addr: z.string().exactOptional(),
        map_id: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.number(),
        limit: z.int(),
        percentage: z.int(),
        results: z
          .array(z.object({ count: z.int(), model: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.number(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesEventsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.enum(['model', 'type', 'type_code', 'mac']).default('model').exactOptional(),
        model: z.string().exactOptional(),
        type: z.string().exactOptional(),
        type_code: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        percentage: z.int(),
        results: z
          .array(z.object({ count: z.int(), type: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesEventsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_type: z.enum(['ap', 'switch', 'gateway']).exactOptional(),
        mac: z.string().exactOptional(),
        model: z.string().exactOptional(),
        text: z.string().exactOptional(),
        timestamp: z.string().exactOptional(),
        type: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string(),
        results: z
          .array(EventsDeviceApSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesExport: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.file().meta({ description: 'File' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesImport: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: z.array(DeviceApSchema),
      }),
    )
    .output(z.array(z.union([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesLastConfigCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.enum(['version', 'name', 'site_id', 'mac']).default('mac').exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        percentage: z.int(),
        results: z
          .array(z.object({ ap: z.string(), count: z.int() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesLastConfigSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
        mac: z.string().exactOptional(),
        version: z.string().exactOptional(),
        name: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(
            z.object({
              channel_24: z.int(),
              channel_5: z.int(),
              radio_macs: z.array(z.string()).exactOptional(),
              radios: z
                .array(z.object({ band: z.string(), channel: z.int() }))
                .min(1)
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
              secpolicy_violated: z.boolean(),
              ssids: z.array(z.string()).exactOptional(),
              ssids_24: z.array(z.string()).exactOptional(),
              ssids_5: z.array(z.string()).exactOptional(),
              timestamp: z.number(),
              version: z.string(),
              wlans: z
                .array(
                  z.object({
                    auth: z.string(),
                    bands: z.array(z.string()).exactOptional(),
                    id: z.uuid(),
                    ssid: z.string(),
                    vlan_ids: z.array(z.string()).exactOptional(),
                  }),
                )
                .min(1)
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesReprovision: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesResetRadioConfig: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        bands: z.array(z.string()).meta({ description: 'list of bands' }),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to reset those with radio disabled. default is false (i.e. if user intentionally disables a radio, honor it)',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesRestart: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_ids: z.array(z.uuid()),
        node: z
          .string()
          .meta({
            description:
              'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        hostname: z.string().exactOptional(),
        type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
        model: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        version: z.string().exactOptional(),
        power_constrained: z.boolean().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        mxtunnel_status: z.enum(['up', 'down']).exactOptional(),
        mxedge_id: z.uuid().exactOptional(),
        lldp_system_name: z.string().exactOptional(),
        lldp_system_desc: z.string().exactOptional(),
        lldp_port_id: z.string().exactOptional(),
        lldp_mgmt_addr: z.string().exactOptional(),
        band_24_channel: z.int().exactOptional(),
        band_5_channel: z.int().exactOptional(),
        band_6_channel: z.int().exactOptional(),
        eth0_port_speed: z.int().exactOptional(),
        sort: z.enum(['timestamp', 'mac', 'model', 'sku']).default('timestamp').exactOptional(),
        'desc-sort': z.enum(['timestamp', 'mac', 'model', 'sku']).exactOptional(),
        stats: z.boolean().default(false).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(z.union([DeviceSearchApSchema, DeviceSearchSwitchGatewaySchema]))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesUpgrade: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        status: z
          .enum([
            'downloading',
            'completed',
            'created',
            'downloaded',
            'upgrading',
            'cancelled',
            'failed',
          ])
          .exactOptional(),
      }),
    )
    .output(z.array(DeviceUpgradeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesUpgrade: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        canary_phases: z
          .array(z.int())
          .default([1, 10, 50, 100])
          .meta({
            description:
              'phases for canary deployment. Each phase represents percentage of AP’s that need to be upgraded. default is [1, 10, 50, 100]',
          })
          .exactOptional(),
        device_ids: z.array(z.string()).exactOptional(),
        enable_p2p: z
          .boolean()
          .meta({ description: 'whether to allow local AP-to-AP FW upgrade' })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              'true will force upgrade when requested version is same as running version',
          })
          .exactOptional(),
        max_failure_percentage: z
          .number()
          .min(0)
          .max(100)
          .default(5)
          .meta({
            description:
              'percentage of failures allowed across the entire upgrade(not applicable for `big_bang`)',
          })
          .exactOptional(),
        max_failures: z
          .array(z.int())
          .meta({
            description:
              'number of failures allowed within each phase(applicable for `canary` or `rrm`). Will be used if provided, else max_failure_percentage will be used',
          })
          .exactOptional(),
        models: z.array(z.string()).exactOptional(),
        p2p_cluster_size: z
          .int()
          .min(0)
          .default(10)
          .meta({ examples: [0] })
          .exactOptional(),
        p2p_parallelism: z
          .int()
          .meta({ description: 'number of parallel p2p download batches to creat' })
          .exactOptional(),
        reboot: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Reboot device immediately after upgrade is completed (Available on Junos OS devices)',
          })
          .exactOptional(),
        reboot_at: z
          .number()
          .meta({
            description: 'reboot start time in epoch seconds, default is `start_time`',
            examples: [1624399840],
          })
          .exactOptional(),
        rrm_first_batch_percentage: z
          .int()
          .meta({
            description: 'percentage of AP’s that need to be present in the first rrm batch',
            examples: [2],
          })
          .exactOptional(),
        rrm_max_batch_percentage: z
          .int()
          .meta({
            description: 'max percentage of AP’s that need to be present in each rrm batch',
            examples: [10],
          })
          .exactOptional(),
        rrm_mesh_upgrade: z
          .string()
          .meta({
            description:
              'sequential or parallel (default parallel). Whether to upgrade mesh AP’s parallelly or sequentially at the end of the upgrade',
          })
          .exactOptional(),
        rrm_node_order: z
          .enum(['fringe_to_center', 'center_to_fringe'])
          .default('fringe_to_center')
          .meta({
            description:
              'Used in rrm to determine whether to start upgrade from fringe or center AP’s',
          })
          .exactOptional(),
        rrm_slow_ramp: z
          .boolean()
          .meta({ description: 'true will make rrm batch sizes slowly ramp up' })
          .exactOptional(),
        snapshot: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Perform recovery snapshot after device is rebooted (Available on Junos OS devices)',
          })
          .exactOptional(),
        start_time: z
          .number()
          .meta({
            description: 'upgrade start time in epoch seconds, default is now',
            examples: [1624399840],
          })
          .exactOptional(),
        strategy: z
          .enum(['big_bang', 'canary', 'serial', 'rrm'])
          .default('big_bang')
          .meta({
            description:
              '`big_bang` (upgrade all at once), `serial` (one at a time), `canary` or `rrm`',
          })
          .exactOptional(),
        version: z
          .string()
          .min(1)
          .default('stable')
          .meta({ examples: ['3.1.5'] })
          .exactOptional(),
      }),
    )
    .output(DeviceUpgradeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesUpgradeUpgradeId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(DeviceUpgradeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesUpgradeUpgradeIdCancel: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesVersions: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        type: z.enum(['ap', 'switch', 'gateway']).default('ap').exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            model: z.string().meta({ description: 'AP model (as seen in the device stats)' }),
            tag: z
              .string()
              .meta({
                description:
                  'annotation, stable / beta / alpha. Or it can be empty or nothing which is likely a dev build',
              })
              .exactOptional(),
            version: z.string().meta({ description: 'firmware version' }),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesZerioze: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        password: z.string().meta({ description: 'FIPS zeroize password' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesDeviceId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.xor([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdDevicesDeviceId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: z
          .xor([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema])
          .meta({ examples: [{ name: 'conference room' }] }),
      }),
    )
    .output(z.xor([DeviceApSchema, DeviceSwitchSchema, DeviceGatewaySchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdDevicesDeviceId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdArp: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({ session: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdBouncePort: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        port: z.string().meta({ description: 'the port to bounce' }).exactOptional(),
        ports: z.array(z.string()).meta({ description: 'list of ports to bounce' }).exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdCableTest: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        port: z.string().meta({ description: 'the port to run the cable test' }),
      }),
    )
    .output(z.object({ session: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdCheckRadiusServer: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        password: z
          .string()
          .meta({ description: 'Specify the password associated with the username' }),
        profile: z
          .string()
          .default('dot1x')
          .meta({ description: 'Specify the access profile associated with the subscriber' })
          .exactOptional(),
        user: z.string().meta({ description: 'Specify the subscriber username to test' }),
      }),
    )
    .output(z.object({ session: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdClearArp: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({ session: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdClearBgp: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        neighbor: z.string().min(1).meta({ description: 'neighbor ip-address or `all`' }),
        type: z.enum(['in', 'out', 'hard', 'soft']).default('hard').exactOptional(),
        vrf: z.string().min(1).meta({ description: 'vrf name' }).exactOptional(),
      }),
    )
    .output(z.object({ session: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdClearBpduError: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        port: z
          .string()
          .meta({
            description:
              'the port on which to clear the detected BPDU error, or `all` for all ports',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdClearMacs: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ports: z
          .array(z.string())
          .meta({
            description:
              'the ports on which to clear the detected BPDU error, or `["all"]` for all ports',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesDeviceIdConfigCmd: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sort: z.enum(['true', 'false']).default('false').exactOptional(),
      }),
    )
    .output(z.object({ cli: z.array(z.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdDevicesDeviceIdHa: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mac: z
          .string()
          .meta({
            description:
              "when `op` ==`replacement_nodeX`, new node1\n's MAC, the device has to be standalone and assigned to the same site",
          })
          .exactOptional(),
        op: z.enum(['swap', 'replace_node1']).default('swap'),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdHa: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        nodes: z
          .array(z.object({ mac: z.string().min(1) }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdDevicesDeviceIdHa: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdImageImageNumber: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        image_number: z.int(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdDevicesDeviceIdImageImageNumber: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        image_number: z.int(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesDeviceIdIot: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(
      z
        .record(z.string(), z.int())
        .meta({ description: 'The property key is the IoT port name (e.g. "A1")' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdDevicesDeviceIdIot: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: z
          .record(z.string(), z.int())
          .meta({
            description: 'the property key is the IoT port name (e.g A0)',
            examples: [{ A1: 1, DO: 0 }],
          }),
      }),
    )
    .output(
      z
        .record(z.string(), z.int())
        .meta({ description: 'The property key is the IoT port name (e.g. "A1")' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdDevicesDeviceIdLocalPortConfig: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ae_disable_lacp: z
          .boolean()
          .meta({ description: 'To disable LACP support for the AE interface' })
          .exactOptional(),
        ae_idx: z
          .int()
          .meta({ description: 'Users could force to use the designated AE name' })
          .exactOptional(),
        aggregated: z.boolean().default(false).exactOptional(),
        critical: z
          .boolean()
          .meta({ description: 'if want to generate port up/down alarm' })
          .exactOptional(),
        description: z.string().exactOptional(),
        disable_autoneg: z
          .boolean()
          .default(false)
          .meta({
            description:
              'if `speed` and `duplex` are specified, whether to disable autonegotiation',
          })
          .exactOptional(),
        duplex: z.enum(['auto', 'full', 'half']).default('auto').exactOptional(),
        dynamic_usage: z
          .string()
          .nullable()
          .meta({ description: 'Enable dynamic usage for this port. Set to `dynamic` to enable.' })
          .exactOptional(),
        esilag: z.boolean().exactOptional(),
        mtu: z
          .int()
          .default(1514)
          .meta({
            description:
              'media maximum transmission unit (MTU) is the largest data unit that can be forwarded without fragmentation',
          })
          .exactOptional(),
        no_local_overwrite: z
          .boolean()
          .meta({ description: 'prevent helpdesk to override the port config' })
          .exactOptional(),
        poe_disabled: z.boolean().default(false).exactOptional(),
        speed: z.enum(['auto', '10m', '100m', '1g', '2.5g', '5g']).default('auto').exactOptional(),
        usage: z
          .string()
          .meta({
            description:
              'port usage name. \n\nIf EVPN is used, use `evpn_uplink`or `evpn_downlink`',
          }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdDevicesDeviceIdLocalPortConfig: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdLocate: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdPing: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        count: z.int().default(10).exactOptional(),
        egress_interface: z
          .string()
          .meta({ description: 'Interface through which packet needs to egress' })
          .exactOptional(),
        host: z.ipv4(),
        size: z.int().min(56).max(65535).default(56).exactOptional(),
      }),
    )
    .output(z.object({ session: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdPollStats: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdReleaseDhcp: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        port: z
          .string()
          .min(1)
          .meta({
            description: 'The nework interface on which to release the current DHCP release',
          }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdRequestZtpPassword: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({ root_password: z.string().min(1) }).meta({ description: '' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdResolveDns: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({ session: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdRestart: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        member: z.string().meta({ description: 'optional for VC member' }).exactOptional(),
        node: z
          .string()
          .meta({
            description:
              'only for SSR: if node is not present, both nodes are restarted\nfor other devices: node should not be present',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdServicePing: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        count: z.int().default(10).exactOptional(),
        host: z.ipv4(),
        service: z.string().meta({ description: 'ping packet takes the same path as the service' }),
        size: z.int().min(56).max(65535).default(56).exactOptional(),
        tenant: z
          .string()
          .meta({ description: 'tenant context in which the packet is sent' })
          .exactOptional(),
      }),
    )
    .output(z.object({ session: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdShowRoute: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        neighbor: z.string().exactOptional(),
        prefix: z.string().meta({ description: 'route prefix' }).exactOptional(),
        protocol: z.string().meta({ description: 'only bgp is supported' }).exactOptional(),
        route: z
          .enum(['received', 'advertised'])
          .meta({
            description:
              'if specified, dump both received and advertised\n* for SSR, show bgp neighbors 10.250.18.202 received-routes/advertised-routes\n* for SRX, show route receive-protocol/advertise-protocol bgp 192.168.255.12',
          })
          .exactOptional(),
        vrf_name: z.string().exactOptional(),
      }),
    )
    .output(z.object({ session: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdShowSession: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.string(),
        service_name: z
          .string()
          .meta({ description: 'The exact service name for which to display the active sessions' })
          .exactOptional(),
      }),
    )
    .output(z.object({ session: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdSnapshot: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(
      z.object({
        status_id: z.string().meta({ description: 'the internal status id' }).exactOptional(),
        staus: z.enum(['starting', 'inprogress', 'success', 'error', 'scheduled']).exactOptional(),
        timestamp: z.number().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdSupport: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        info: z
          .enum(['process', 'outbound-ssh', 'full'])
          .default('full')
          .meta({ description: 'optional choice: process, outbound-ssh, and full (default)' })
          .exactOptional(),
        node: z
          .string()
          .meta({
            description:
              'optional: for SSR, if node is not present, both nodes support files are uploaded',
          })
          .exactOptional(),
        num_messages_files: z
          .int()
          .min(1)
          .max(10)
          .default(1)
          .meta({ description: 'optional: number of most recent messages files to upload.' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdSyntheticTest: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        hostname: z.string().meta({ description: 'if `type`==`dns`' }).exactOptional(),
        ip: z.string().meta({ description: 'if `type`==`arp`' }).exactOptional(),
        password: z.string().meta({ description: 'if `type`==`radius`' }).exactOptional(),
        type: z
          .enum(['dns', 'arp', 'dhcp', 'curl', 'radius', 'speedtest', 'dhcp6'])
          .exactOptional(),
        url: z.string().meta({ description: 'if `type`==`curl`' }).exactOptional(),
        username: z.string().meta({ description: 'if `type`==`radius`' }).exactOptional(),
        vlan_id: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdTraceroute: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        host: z.string().meta({ description: 'host name' }).exactOptional(),
        port: z
          .int()
          .default(33434)
          .meta({ description: 'when protocol=udp, the udp port to use' })
          .exactOptional(),
        protocol: z
          .enum(['udp', 'icmp'])
          .default('udp')
          .meta({ description: 'udp (default) /icmp' })
          .exactOptional(),
        timeout: z
          .int()
          .default(60)
          .meta({ description: 'maximum time in seconds to wait for the response' })
          .exactOptional(),
      }),
    )
    .output(z.object({ session: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdUnlocate: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdUpgrade: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        version: z.string().default('stable'),
      }),
    )
    .output(
      z.object({
        status: z.enum(['starting', 'inprogress', 'success', 'error', 'scheduled']),
        status_id: z.int().meta({ description: 'the internal status id' }),
        timestamp: z.number().meta({ description: 'timestamp' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdDevicesDeviceIdVc: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({ id: DeviceSwitchVcSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdDevicesDeviceIdVc: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        member: z.int().meta({ description: 'Only if `op`==`renumber`' }).exactOptional(),
        members: z
          .array(
            z.object({
              mac: z
                .string()
                .meta({ description: 'same as the mac of device_id. Required if `op`==`add`' })
                .exactOptional(),
              member: z
                .int()
                .meta({ description: 'Required if `op`==`remove`. Optional if `op`==`add`' })
                .exactOptional(),
              vc_ports: z
                .array(z.string())
                .meta({ description: 'Optional. Only if `op`==`add`' })
                .exactOptional(),
              vc_role: z
                .enum(['master', 'backup', 'linecard'])
                .meta({ description: 'Optional. Only if `op`==`add`' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        'new-member': z.int().meta({ description: 'Only if `op`==`renumber`' }).exactOptional(),
        op: z.enum(['add', 'remove', 'renumber']).exactOptional(),
      }),
    )
    .output(z.object({ id: DeviceSwitchVcSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdVc: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        member: z.int().meta({ description: 'Only if `op`==`renumber`' }).exactOptional(),
        members: z
          .array(
            z.object({
              mac: z
                .string()
                .meta({ description: 'same as the mac of device_id. Required if `op`==`add`' })
                .exactOptional(),
              member: z
                .int()
                .meta({ description: 'Required if `op`==`remove`. Optional if `op`==`add`' })
                .exactOptional(),
              vc_ports: z
                .array(z.string())
                .meta({ description: 'Optional. Only if `op`==`add`' })
                .exactOptional(),
              vc_role: z
                .enum(['master', 'backup', 'linecard'])
                .meta({ description: 'Optional. Only if `op`==`add`' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        'new-member': z.int().meta({ description: 'Only if `op`==`renumber`' }).exactOptional(),
        op: z.enum(['add', 'remove', 'renumber']).exactOptional(),
      }),
    )
    .output(z.object({ id: DeviceSwitchVcSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdDevicesDeviceIdVc: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdDevicesDeviceIdVcVcPort: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        members: z
          .array(z.object({ member: z.number(), vc_ports: z.array(z.string()).exactOptional() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        op: z.enum(['set', 'delete']),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdEventsFastRoam: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        type: z.enum(['success', 'fail', 'none']).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z
          .string()
          .meta({
            description:
              'the link to query next set of results. value is null if no next page exists.',
          })
          .exactOptional(),
        results: z
          .array(
            z.object({
              ap_mac: z.string(),
              client_mac: z.string(),
              fromap: z.string(),
              latency: z.number(),
              ssid: z.string(),
              subtype: z.string().exactOptional(),
              timestamp: z.number().meta({ description: 'timestamp of the event in nsec' }),
              type: z
                .enum(['success', 'fail', 'none', 'poor', 'pingpong', 'slow'])
                .meta({ description: 'success / fail / none / poor/ pingpong / slow' })
                .exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdEventsInterference: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        page: z.int(),
        results: z
          .array(
            z.object({
              ap_id: z.uuid(),
              band: z.int(),
              channel_util: z.number(),
              channels: z.array(z.int()).exactOptional(),
              rssi: z.number(),
              source: z.string(),
              timestamp: z.number(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdEventsSystemCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.literal('type').default('type').exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdEventsSystemSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        type: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(EventsDeviceApSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdEvpnTopologies: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(JunosEvpnTopologySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdEvpnTopologies: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
        pod_names: z
          .record(z.string(), z.string())
          .meta({ description: 'Property key is the pod number' })
          .exactOptional(),
        switches: z
          .array(
            z.object({
              deviceprofile_id: z
                .string()
                .meta({ examples: ['6a1deab1-96df-4fa2-8455-d5253f943d06'] })
                .exactOptional(),
              downlink_ips: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
              downlinks: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
              esilaglinks: z.array(z.string()).exactOptional(),
              evpn_id: z.int().exactOptional(),
              mac: z.string().min(1).exactOptional(),
              pod: z
                .int()
                .min(1)
                .max(255)
                .default(1)
                .meta({
                  description:
                    'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
                })
                .exactOptional(),
              role: z
                .enum(['core', 'distribution', 'access', 'collapsed-core', 'none', 'esilag-access'])
                .meta({ description: 'use `role`==`none` to remove a switch from the topology' })
                .exactOptional(),
              site_id: z
                .string()
                .meta({ examples: ['1916d52a-4a90-11e5-8b45-1258369c38a9'] })
                .exactOptional(),
              uplinks: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
            }),
          )
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(JunosEvpnTopologySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdEvpnTopologiesEvpnTopologyId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdEvpnTopologiesEvpnTopologyId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
        pod_names: z
          .record(z.string(), z.string())
          .meta({ description: 'Property key is the pod number' })
          .exactOptional(),
        switches: z
          .array(
            z.object({
              deviceprofile_id: z
                .string()
                .meta({ examples: ['6a1deab1-96df-4fa2-8455-d5253f943d06'] })
                .exactOptional(),
              downlink_ips: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
              downlinks: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
              esilaglinks: z.array(z.string()).exactOptional(),
              evpn_id: z.int().exactOptional(),
              mac: z.string().min(1).exactOptional(),
              pod: z
                .int()
                .min(1)
                .max(255)
                .default(1)
                .meta({
                  description:
                    'optionally, for distribution / access / esilag-access, they can be placed into different pods.\ne.g. \n* for CLOS, to group dist / access switches into pods\n* for ERB/CRB, to group dist / esilag-access into pods',
                })
                .exactOptional(),
              role: z
                .enum(['core', 'distribution', 'access', 'collapsed-core', 'none', 'esilag-access'])
                .meta({ description: 'use `role`==`none` to remove a switch from the topology' })
                .exactOptional(),
              site_id: z
                .string()
                .meta({ examples: ['1916d52a-4a90-11e5-8b45-1258369c38a9'] })
                .exactOptional(),
              uplinks: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
            }),
          )
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(JunosEvpnTopologySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdEvpnTopologiesEvpnTopologyId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        evpn_topology_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdGuests: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(GuestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdGuestsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.enum(['auth_method', 'ssid', 'company']).default('auth_method').exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdGuestsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.string().exactOptional(),
        auth_method: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string(),
        results: z
          .array(
            z.object({
              ap: z.string(),
              auth_method: z.string(),
              authorized_expiring_time: z.number(),
              authorized_time: z.number(),
              company: z.string(),
              email: z.string(),
              name: z.string(),
              ssid: z.string(),
              timestamp: z.number(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdGuestsGuestMac: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(GuestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdGuestsGuestMac: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
        authorized: z
          .boolean()
          .meta({ description: 'whether the guest is current authorized' })
          .exactOptional(),
        authorized_expiring_time: z
          .int()
          .meta({ description: 'when the authorization would expire', examples: [1480704955] })
          .exactOptional(),
        authorized_time: z
          .int()
          .meta({ description: 'when the guest was authorized', examples: [1480704355] })
          .exactOptional(),
        company: z
          .string()
          .meta({ description: 'optional, the info provided by user', examples: ['abc'] })
          .exactOptional(),
        email: z
          .email()
          .meta({ description: 'optional, the info provided by user', examples: ['john@abc.com'] })
          .exactOptional(),
        field1: z
          .string()
          .meta({ description: 'optional, the info provided by user' })
          .exactOptional(),
        field2: z.string().exactOptional(),
        field3: z.string().exactOptional(),
        field4: z.string().exactOptional(),
        mac: z.string().meta({ description: 'mac' }).exactOptional(),
        minutes: z
          .int()
          .meta({ description: 'minutes, the maximum is 259200 (180 days)' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'optional, the info provided by user', examples: ['John Smith'] })
          .exactOptional(),
        ssid: z
          .string()
          .meta({ examples: ['Guest-SSID'], readOnly: true })
          .exactOptional(),
        wlan_id: z
          .uuid()
          .meta({ examples: ['6748cfa6-4e12-11e6-9188-0242ac110007'], readOnly: true })
          .exactOptional(),
      }),
    )
    .output(GuestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdGuestsGuestMac: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        guest_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdInsightsClientClientMacMetric: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        client_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
        metric: z.string(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        interval: z.int(),
        results: z
          .array(z.object({}))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'results depends on the `metric`' }),
        start: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdInsightsDeviceDeviceMacMetric: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
        device_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        interval: z.int(),
        results: z.array(z.xor([z.string(), z.int()])),
        rt: z.array(z.string()).exactOptional(),
        start: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdInsightsRogues: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        type: z.enum(['honeypot', 'lan', 'others', 'spoof']).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z
          .string()
          .meta({
            description:
              'link to next set of results. If more results aren’t present, next is null.',
          })
          .exactOptional(),
        results: z
          .array(
            z.object({
              ap_mac: z
                .string()
                .meta({
                  description:
                    'mac of the device that had strongest signal strength for ssid/bssid pair',
                }),
              avg_rssi: z
                .number()
                .meta({ description: 'average signal strength of ap_mac for ssid/bssid pair' }),
              bssid: z.string().meta({ description: 'bssid of the network detected as threat' }),
              channel: z
                .string()
                .meta({ description: 'channel over which ap_mac heard ssid/bssid pair' }),
              delta_x: z
                .number()
                .meta({ description: 'X position relative to the reporting AP (`ap_mac`)' })
                .exactOptional(),
              delta_y: z
                .number()
                .meta({ description: 'Y position relative to the reporting AP (`ap_mac`)' })
                .exactOptional(),
              num_aps: z.int().meta({ description: 'num of aps that heard the ssid/bssid pair' }),
              seen_on_lan: z
                .boolean()
                .meta({
                  description:
                    'whether the reporting AP see a wireless client (on LAN) connecting to it',
                })
                .exactOptional(),
              ssid: z
                .string()
                .meta({ description: 'ssid of the network detected as threat' })
                .exactOptional(),
              times_heard: z
                .int()
                .meta({
                  description:
                    'represents number of times the pair was heard in the interval. Each count roughly corresponds to a minute.',
                })
                .exactOptional(),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdInsightsRoguesClients: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string(),
        results: z
          .array(
            z.object({
              annotation: z.string(),
              ap_mac: z.string(),
              avg_rssi: z.number(),
              band: z.string(),
              bssid: z.string(),
              client_mac: z.string(),
              num_aps: z.int(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdInsightsMetric: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        metric: z.string(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        interval: z
          .string()
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        interval: z.int(),
        results: z
          .array(z.object({}))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'results depends on the `metric`' }),
        start: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdLicensesUsages: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z.object({
        org_entitled: z
          .record(z.string(), z.int())
          .meta({ description: 'license entitlement for the entire org' }),
        svna_enabled: z
          .boolean()
          .meta({ description: 'license entitlement for the Switch device whether SVNA enabled' }),
        trial_enabled: z.boolean(),
        usages: z
          .record(z.string(), z.int())
          .meta({ description: 'subscriptions and their quantities' }),
        vna_enabled: z
          .boolean()
          .meta({ description: 'license entitlement for the AP device whether VNA enabled' }),
        wvna_enabled: z
          .boolean()
          .meta({ description: 'license entitlement for the Gateway device whether WVNA enabled' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdLocationCoverage: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.string().exactOptional(),
        type: z.enum(['sdkclient', 'client', 'asset']).default('sdkclient').exactOptional(),
        duration: z.enum(['1d', '5h', '1h', '30m']).default('1h').exactOptional(),
        resolution: z.enum(['default', 'fine']).default('default').exactOptional(),
        client_type: z.string().exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        beams_means: z
          .array(z.array(z.number()))
          .meta({
            description:
              'list of [x, y, mean]s, x/y are in meters (UI would need to use map.ppm to calulate the pixel location from top-left).',
          }),
        end: z.int(),
        gridsize: z.number().meta({ description: 'the size of grid, in meter' }),
        result_def: z
          .array(z.string())
          .meta({ description: 'list of names annotating the fields in results' }),
        results: z
          .array(z.array(z.number()))
          .meta({ description: 'list of results, see result_def.' }),
        start: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdLocationMlCurrent: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .array(z.object({}))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdLocationMlDefaults: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(z.object({}))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdLocationMlDeviceDeviceId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: ModelMlSchema,
      }),
    )
    .output(
      z
        .array(z.object({}))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdLocationMlDeviceDeviceId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdLocationMlMapMapId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: ModelMlSchema,
      }),
    )
    .output(
      z
        .array(z.object({}))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdLocationMlMapMapId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdLocationMlResetMapMapId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdLocationMlUpdates: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.string().exactOptional(),
        map_ip: z.string().exactOptional(),
        client_type: z.string().exactOptional(),
        duration: z.string().exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        interval: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        interval: z.int(),
        start: z.int(),
        updates: z
          .array(
            z.object({
              client_type: z.string(),
              completed: z.number(),
              int: z.number(),
              level: z.number(),
              ple: z.number(),
              timestamp: z.number(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdMaps: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(MapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMaps: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        flags: z
          .object({})
          .meta({ description: 'name/val pair objects for location engine to use' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        height: z
          .number()
          .meta({ description: 'when type=image, height of the image map' })
          .exactOptional(),
        height_m: z.number().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        latlng_br: z
          .object({ lat: z.string().exactOptional(), lng: z.string().exactOptional() })
          .meta({
            description: 'when type=google, latitude / longitude of the bottom-right corner',
          })
          .exactOptional(),
        latlng_tl: z
          .object({ lat: z.string().exactOptional(), lng: z.string().exactOptional() })
          .meta({ description: 'when type=google, latitude / longitude of the top-left corner' })
          .exactOptional(),
        locked: z
          .boolean()
          .default(false)
          .meta({ description: 'whether this map is considered locked down' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name of the map' }).exactOptional(),
        occupancy_limit: z.int().exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        orientation: z
          .number()
          .default(0)
          .meta({ description: 'orientation of the map, 0 means up is north, 90 means up is west' })
          .exactOptional(),
        origin_x: z
          .number()
          .meta({ description: 'the user-annotated x origin, pixels' })
          .exactOptional(),
        origin_y: z
          .number()
          .meta({ description: 'the user-annotated y origin, pixels' })
          .exactOptional(),
        ppm: z.number().meta({ description: 'when type=image, pixels per meter' }).exactOptional(),
        sitesurvey_path: z
          .array(
            z.object({
              coordinate: z.string().exactOptional(),
              id: z.uuid().exactOptional(),
              name: z.string().exactOptional(),
              nodes: z.array(MapNodeSchema).min(0).exactOptional(),
            }),
          )
          .min(0)
          .meta({ description: 'sitesurvey_path' })
          .exactOptional(),
        thumbnail_url: z
          .string()
          .meta({
            description: 'when type=image, the url for the thumbnail image / preview',
            readOnly: true,
          })
          .exactOptional(),
        type: z.enum(['image', 'google']).default('image').exactOptional(),
        url: z
          .string()
          .meta({ description: 'when type=image, the url', readOnly: true })
          .exactOptional(),
        use_auto_orientation: z
          .boolean()
          .default(false)
          .meta({ description: 'whether this map uses autooreintation values or ignores them' })
          .exactOptional(),
        use_auto_placement: z
          .boolean()
          .default(false)
          .meta({ description: 'whether this map uses autoplacement values or ignores them' })
          .exactOptional(),
        view: z
          .enum(['roadmap', 'satellite', 'hybrid', 'terrain'])
          .nullable()
          .meta({ description: 'when type=google' })
          .exactOptional(),
        wall_path: z
          .object({
            coordinate: z.string().exactOptional(),
            name: z.string().exactOptional(),
            nodes: z.array(MapNodeSchema).min(0).exactOptional(),
          })
          .meta({ description: 'a JSON blob for wall definition (same format as wayfinding_path)' })
          .exactOptional(),
        wayfinding: z
          .object({
            micello: z
              .object({
                account_key: z.string().exactOptional(),
                default_level_id: z.int().exactOptional(),
                map_id: z.uuid().exactOptional(),
              })
              .exactOptional(),
            snap_to_path: z.boolean().exactOptional(),
          })
          .meta({ description: 'properties related to wayfinding' })
          .exactOptional(),
        wayfinding_path: z
          .object({
            coordinate: z.string().exactOptional(),
            nodes: z.array(MapNodeSchema).min(0).exactOptional(),
          })
          .meta({ description: 'a JSON blob for wayfinding (using Dijkstra’s algorithm)' })
          .exactOptional(),
        width: z
          .number()
          .meta({ description: 'when type=image, width of the image map' })
          .exactOptional(),
        width_m: z.number().exactOptional(),
      }),
    )
    .output(MapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsImport: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .object({
          aps: z
            .array(
              z.object({
                action: z
                  .enum([
                    'placed',
                    'assigned-placed',
                    'named-placed',
                    'assigned-named-placed',
                    'ignored',
                  ])
                  .exactOptional(),
                floorplan_id: z.string().min(1).exactOptional(),
                height: z.number().exactOptional(),
                mac: z.string().min(1),
                map_id: z.string().min(1).exactOptional(),
                orientation: z.number().exactOptional(),
                reason: z.string().min(1).exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          floorplans: z
            .array(
              z.object({
                action: z.enum(['imported', 'ignored']).exactOptional(),
                id: z.string().min(1).exactOptional(),
                map_id: z.string().min(1).exactOptional(),
                name: z.string().min(1).exactOptional(),
                reason: z.string().min(1).exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          site_id: z.string().min(1),
          summary: z
            .object({
              num_ap_assigned: z.number(),
              num_inv_assigned: z.number().exactOptional(),
              num_map_assigned: z.number().exactOptional(),
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdMapsMapId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(MapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdMapsMapId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        flags: z
          .object({})
          .meta({ description: 'name/val pair objects for location engine to use' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        height: z
          .number()
          .meta({ description: 'when type=image, height of the image map' })
          .exactOptional(),
        height_m: z.number().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        latlng_br: z
          .object({ lat: z.string().exactOptional(), lng: z.string().exactOptional() })
          .meta({
            description: 'when type=google, latitude / longitude of the bottom-right corner',
          })
          .exactOptional(),
        latlng_tl: z
          .object({ lat: z.string().exactOptional(), lng: z.string().exactOptional() })
          .meta({ description: 'when type=google, latitude / longitude of the top-left corner' })
          .exactOptional(),
        locked: z
          .boolean()
          .default(false)
          .meta({ description: 'whether this map is considered locked down' })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name of the map' }).exactOptional(),
        occupancy_limit: z.int().exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        orientation: z
          .number()
          .default(0)
          .meta({ description: 'orientation of the map, 0 means up is north, 90 means up is west' })
          .exactOptional(),
        origin_x: z
          .number()
          .meta({ description: 'the user-annotated x origin, pixels' })
          .exactOptional(),
        origin_y: z
          .number()
          .meta({ description: 'the user-annotated y origin, pixels' })
          .exactOptional(),
        ppm: z.number().meta({ description: 'when type=image, pixels per meter' }).exactOptional(),
        sitesurvey_path: z
          .array(
            z.object({
              coordinate: z.string().exactOptional(),
              id: z.uuid().exactOptional(),
              name: z.string().exactOptional(),
              nodes: z.array(MapNodeSchema).min(0).exactOptional(),
            }),
          )
          .min(0)
          .meta({ description: 'sitesurvey_path' })
          .exactOptional(),
        thumbnail_url: z
          .string()
          .meta({
            description: 'when type=image, the url for the thumbnail image / preview',
            readOnly: true,
          })
          .exactOptional(),
        type: z.enum(['image', 'google']).default('image').exactOptional(),
        url: z
          .string()
          .meta({ description: 'when type=image, the url', readOnly: true })
          .exactOptional(),
        use_auto_orientation: z
          .boolean()
          .default(false)
          .meta({ description: 'whether this map uses autooreintation values or ignores them' })
          .exactOptional(),
        use_auto_placement: z
          .boolean()
          .default(false)
          .meta({ description: 'whether this map uses autoplacement values or ignores them' })
          .exactOptional(),
        view: z
          .enum(['roadmap', 'satellite', 'hybrid', 'terrain'])
          .nullable()
          .meta({ description: 'when type=google' })
          .exactOptional(),
        wall_path: z
          .object({
            coordinate: z.string().exactOptional(),
            name: z.string().exactOptional(),
            nodes: z.array(MapNodeSchema).min(0).exactOptional(),
          })
          .meta({ description: 'a JSON blob for wall definition (same format as wayfinding_path)' })
          .exactOptional(),
        wayfinding: z
          .object({
            micello: z
              .object({
                account_key: z.string().exactOptional(),
                default_level_id: z.int().exactOptional(),
                map_id: z.uuid().exactOptional(),
              })
              .exactOptional(),
            snap_to_path: z.boolean().exactOptional(),
          })
          .meta({ description: 'properties related to wayfinding' })
          .exactOptional(),
        wayfinding_path: z
          .object({
            coordinate: z.string().exactOptional(),
            nodes: z.array(MapNodeSchema).min(0).exactOptional(),
          })
          .meta({ description: 'a JSON blob for wayfinding (using Dijkstra’s algorithm)' })
          .exactOptional(),
        width: z
          .number()
          .meta({ description: 'when type=image, width of the image map' })
          .exactOptional(),
        width_m: z.number().exactOptional(),
      }),
    )
    .output(MapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdMapsMapId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdAutoOrient: t.procedure
    .input(
      z.object({
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(
      z.object({
        state: z
          .enum(['Not Started', 'Enqueued', 'Oriented'])
          .meta({ description: 'The state of auto orient for a given map derived from an Enum' })
          .exactOptional(),
        time_queued: z
          .number()
          .meta({ description: 'Time when auto orient process was last queued for this map' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdMapsMapIdAutoOrient: t.procedure
    .input(
      z.object({
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdMapsMapIdAutoPlacement: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(
      z.object({
        estimated_time_left: z
          .number()
          .meta({ description: 'estimate of the time to completion' })
          .exactOptional(),
        state: z
          .enum(['Not Started', 'In Progress', 'Localized'])
          .meta({ description: 'The state of autoplacement for a given map.' })
          .exactOptional(),
        time_queued: z
          .number()
          .meta({ description: 'Time when autoplacement process was last queued for this map' })
          .exactOptional(),
        time_stopped: z
          .number()
          .meta({
            description:
              'time when autoplacement finished whether complete or prematurely terminated.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdAutoPlacement: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_ids: z
          .array(z.string())
          .meta({ description: 'list of device macs' })
          .exactOptional(),
        force_collection: z
          .boolean()
          .default(false)
          .meta({
            description:
              '* If `force_collection`==`false`: the API Iattempts to start localization with existing data. \n* If `force_collection`==`true`: maintenance the API attempts to start orchestration.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdMapsMapIdAutoPlacement: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdClearAutoOrient: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_ids: z
          .array(z.string())
          .meta({ description: 'list of device macs' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdClearAutoplacement: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_ids: z
          .array(z.string())
          .meta({ description: 'list of device macs' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdImage: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdMapsMapIdImage: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdReplace: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdRevertAutoOrient: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_ids: z
          .array(z.string())
          .meta({ description: 'list of device macs' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdRevertAutoplacement: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_ids: z
          .array(z.string())
          .meta({ description: 'list of device macs' })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdSetMap: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_ids: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        locked: z.array(z.string()).exactOptional(),
        moved: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMapsMapIdWayfindingImport: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: z.xor([
          z.object({
            client_id: z.uuid().meta({ description: 'the client id' }),
            client_secret: z.string().meta({ description: 'the client secret' }),
            customer_id: z.int().meta({ description: 'the jibestream customer record id' }),
            endpoint_url: z.string().meta({ description: 'the map contents endpoint host' }),
            map_id: z.uuid().meta({ description: 'the jibestream map id' }),
            mmpp: z.int().meta({ description: 'millimeter per pixel' }),
            ppm: z.number().meta({ description: 'pixel per meter, same as the map JSON value.' }),
            vendor_name: z
              .literal('jibestream')
              .default('jibestream')
              .meta({ description: 'the vendor ‘jibestream’' }),
            venue_id: z.int().meta({ description: 'the venue or organization id' }),
          }),
          z.object({
            account_key: z
              .string()
              .meta({ description: 'the account key that has access to the map' }),
            default_level_id: z.int().meta({ description: 'micello floor/level id' }),
            map_id: z.uuid().meta({ description: 'micello map id' }),
            vendor_name: z
              .literal('micello')
              .default('micello')
              .meta({ description: 'the vendor ‘micello’' }),
          }),
        ]),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdMxedges: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(MxedgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMxedges: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z
          .uuid()
          .meta({ examples: ['95ddd29a-6a3c-929e-a431-51a5b09f36a6'], readOnly: true })
          .exactOptional(),
        magic: z
          .string()
          .meta({ examples: ['L-NpT5gi-ADR8WTFd4EiQPY3cP5WdSoD'], readOnly: true })
          .exactOptional(),
        model: z.string().meta({ examples: ['ME-100'] }),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        mxagent_registered: z.boolean().meta({ readOnly: true }).exactOptional(),
        mxcluster_id: z
          .uuid()
          .meta({
            description: 'MxCluster this MxEdge belongs to',
            examples: ['572586b7-f97b-a22b-526c-8b97a3f609c4'],
          })
          .exactOptional(),
        mxedge_mgmt: z
          .object({
            mist_password: z
              .string()
              .meta({ examples: ['MIST_PASSWORD'] })
              .exactOptional(),
            root_password: z
              .string()
              .meta({ examples: ['ROOT_PASSWORD'] })
              .exactOptional(),
          })
          .exactOptional(),
        name: z.string().meta({ examples: ['Guest'] }),
        ntp_servers: z.array(z.string()).exactOptional(),
        oob_ip_config: z
          .object({
            dns: z
              .array(z.string().meta({ examples: ['"8.8.8.8"'] }))
              .default(['8.8.8.8', '8.8.4.4'])
              .meta({ description: 'if `type`=`static`' })
              .exactOptional(),
            gateway: z
              .string()
              .meta({ description: 'if `type`=`static`', examples: ['10.2.1.254'] })
              .exactOptional(),
            ip: z
              .string()
              .meta({ description: 'if `type`=`static`', examples: ['10.2.1.2'] })
              .exactOptional(),
            netmask: z
              .string()
              .meta({ description: 'if `type`=`static`', examples: ['255.255.255.0'] })
              .exactOptional(),
            type: z
              .enum(['static', 'dhcp'])
              .default('dhcp')
              .meta({ examples: ['static'] })
              .exactOptional(),
          })
          .meta({
            description: 'ip configuration of the Mist Edge out-of-band management interface',
          })
          .exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        proxy: z
          .object({
            url: z
              .string()
              .meta({
                description: 'Proxy Configuration to talk to Mist',
                examples: ['http://proxy.internal:8080/'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        services: z
          .array(z.string().default('tunterm'))
          .meta({ description: 'list of services to run, tunterm only for now' })
          .exactOptional(),
        tunterm_dhcpd_config: z
          .looseObject({
            enabled: z.boolean().default(false).exactOptional(),
            servers: z
              .array(z.string())
              .meta({ description: 'list of DHCP servers; required if `type`==`relay`' })
              .exactOptional(),
            type: z.literal('relay').default('relay').exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['enabled', 'servers', 'type'].includes(key) ||
                z
                  .object({
                    enabled: z.boolean().default(false).exactOptional(),
                    servers: z
                      .array(z.string())
                      .meta({ description: 'list of DHCP servers; required if `type`==`relay`' })
                      .exactOptional(),
                    type: z.literal('relay').default('relay').exactOptional(),
                  })
                  .safeParse(value).success,
            ),
          )
          .meta({ description: 'global and per-VLAN. The property key is the VLAN ID' })
          .exactOptional(),
        tunterm_extra_routes: z
          .record(z.string(), z.object({ via: z.string().exactOptional() }))
          .meta({ description: 'The property key is a CIDR' })
          .exactOptional(),
        tunterm_igmp_snooping_config: z
          .object({
            enabled: z.boolean().default(false).exactOptional(),
            querier: z
              .object({
                max_response_time: z
                  .int()
                  .meta({
                    description: 'querier’s query response interval, in tenths-of-seconds',
                    examples: [10],
                  })
                  .exactOptional(),
                mtu: z
                  .int()
                  .meta({
                    description: 'the MTU we use (needed when forming large IGMPv3 Reports)',
                    examples: [1500],
                  })
                  .exactOptional(),
                query_interval: z
                  .int()
                  .meta({ description: 'querier’s query interval, in seconds', examples: [125] })
                  .exactOptional(),
                robustness: z
                  .int()
                  .min(1)
                  .max(7)
                  .meta({ description: 'querier’s robustness ' })
                  .exactOptional(),
                version: z
                  .int()
                  .meta({ description: 'querier’s maximum protocol version', examples: [3] })
                  .exactOptional(),
              })
              .exactOptional(),
            vlan_ids: z
              .array(z.int().meta({ examples: [2] }))
              .meta({ description: 'the list of vlans on which tunterm performs IGMP snooping' })
              .exactOptional(),
          })
          .exactOptional(),
        tunterm_ip_config: z
          .object({
            gateway: z.string().meta({ examples: ['10.2.1.254'] }),
            ip: z.string().meta({ description: 'untagged VLAN', examples: ['10.2.1.1'] }),
            netmask: z.string().meta({ examples: ['255.255.255.0'] }),
          })
          .meta({ description: 'ip configuration of the Mist Tunnel interface' })
          .exactOptional(),
        tunterm_monitoring: z.array(SiteTuntermMonitoringSchema).exactOptional(),
        tunterm_other_ip_configs: z
          .record(z.string(), z.object({ ip: z.string(), netmask: z.string() }))
          .meta({ description: 'ip configs by VLAN ID. The property key is the VLAN ID' })
          .exactOptional(),
        tunterm_port_config: z
          .object({
            downstream_ports: z
              .array(z.string())
              .meta({ description: 'list of ports to be used for downstream (to AP) purpose' })
              .exactOptional(),
            separate_upstream_downstream: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'weather to separate upstream / downstream ports. default is false where all ports will be used.',
              })
              .exactOptional(),
            upstream_port_vlan_id: z
              .int()
              .default(1)
              .meta({ description: 'native VLAN id for upstream ports', examples: [30] })
              .exactOptional(),
            upstream_ports: z
              .array(z.string())
              .meta({ description: 'list of ports to be used for upstrea purpose (to LAN)' })
              .exactOptional(),
          })
          .meta({ description: 'ethernet port configurations' })
          .exactOptional(),
        tunterm_registered: z.boolean().meta({ readOnly: true }).exactOptional(),
        tunterm_switch_config: z
          .looseObject({ enabled: z.boolean().exactOptional() })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['enabled'].includes(key) ||
                z
                  .object({
                    port_vlan_id: z.int().exactOptional(),
                    vlan_ids: z.array(z.union([z.int(), z.string()])).exactOptional(),
                  })
                  .safeParse(value).success,
            ),
          )
          .meta({ description: 'if custom vlan settings are desired' })
          .exactOptional(),
        versions: z
          .object({ mxagent: z.string().exactOptional(), tuntnerm: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .output(MxedgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdMxedgesMxedgeId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdMxedgesMxedgeId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z
          .uuid()
          .meta({ examples: ['95ddd29a-6a3c-929e-a431-51a5b09f36a6'], readOnly: true })
          .exactOptional(),
        magic: z
          .string()
          .meta({ examples: ['L-NpT5gi-ADR8WTFd4EiQPY3cP5WdSoD'], readOnly: true })
          .exactOptional(),
        model: z.string().meta({ examples: ['ME-100'] }),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        mxagent_registered: z.boolean().meta({ readOnly: true }).exactOptional(),
        mxcluster_id: z
          .uuid()
          .meta({
            description: 'MxCluster this MxEdge belongs to',
            examples: ['572586b7-f97b-a22b-526c-8b97a3f609c4'],
          })
          .exactOptional(),
        mxedge_mgmt: z
          .object({
            mist_password: z
              .string()
              .meta({ examples: ['MIST_PASSWORD'] })
              .exactOptional(),
            root_password: z
              .string()
              .meta({ examples: ['ROOT_PASSWORD'] })
              .exactOptional(),
          })
          .exactOptional(),
        name: z.string().meta({ examples: ['Guest'] }),
        ntp_servers: z.array(z.string()).exactOptional(),
        oob_ip_config: z
          .object({
            dns: z
              .array(z.string().meta({ examples: ['"8.8.8.8"'] }))
              .default(['8.8.8.8', '8.8.4.4'])
              .meta({ description: 'if `type`=`static`' })
              .exactOptional(),
            gateway: z
              .string()
              .meta({ description: 'if `type`=`static`', examples: ['10.2.1.254'] })
              .exactOptional(),
            ip: z
              .string()
              .meta({ description: 'if `type`=`static`', examples: ['10.2.1.2'] })
              .exactOptional(),
            netmask: z
              .string()
              .meta({ description: 'if `type`=`static`', examples: ['255.255.255.0'] })
              .exactOptional(),
            type: z
              .enum(['static', 'dhcp'])
              .default('dhcp')
              .meta({ examples: ['static'] })
              .exactOptional(),
          })
          .meta({
            description: 'ip configuration of the Mist Edge out-of-band management interface',
          })
          .exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        proxy: z
          .object({
            url: z
              .string()
              .meta({
                description: 'Proxy Configuration to talk to Mist',
                examples: ['http://proxy.internal:8080/'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        services: z
          .array(z.string().default('tunterm'))
          .meta({ description: 'list of services to run, tunterm only for now' })
          .exactOptional(),
        tunterm_dhcpd_config: z
          .looseObject({
            enabled: z.boolean().default(false).exactOptional(),
            servers: z
              .array(z.string())
              .meta({ description: 'list of DHCP servers; required if `type`==`relay`' })
              .exactOptional(),
            type: z.literal('relay').default('relay').exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['enabled', 'servers', 'type'].includes(key) ||
                z
                  .object({
                    enabled: z.boolean().default(false).exactOptional(),
                    servers: z
                      .array(z.string())
                      .meta({ description: 'list of DHCP servers; required if `type`==`relay`' })
                      .exactOptional(),
                    type: z.literal('relay').default('relay').exactOptional(),
                  })
                  .safeParse(value).success,
            ),
          )
          .meta({ description: 'global and per-VLAN. The property key is the VLAN ID' })
          .exactOptional(),
        tunterm_extra_routes: z
          .record(z.string(), z.object({ via: z.string().exactOptional() }))
          .meta({ description: 'The property key is a CIDR' })
          .exactOptional(),
        tunterm_igmp_snooping_config: z
          .object({
            enabled: z.boolean().default(false).exactOptional(),
            querier: z
              .object({
                max_response_time: z
                  .int()
                  .meta({
                    description: 'querier’s query response interval, in tenths-of-seconds',
                    examples: [10],
                  })
                  .exactOptional(),
                mtu: z
                  .int()
                  .meta({
                    description: 'the MTU we use (needed when forming large IGMPv3 Reports)',
                    examples: [1500],
                  })
                  .exactOptional(),
                query_interval: z
                  .int()
                  .meta({ description: 'querier’s query interval, in seconds', examples: [125] })
                  .exactOptional(),
                robustness: z
                  .int()
                  .min(1)
                  .max(7)
                  .meta({ description: 'querier’s robustness ' })
                  .exactOptional(),
                version: z
                  .int()
                  .meta({ description: 'querier’s maximum protocol version', examples: [3] })
                  .exactOptional(),
              })
              .exactOptional(),
            vlan_ids: z
              .array(z.int().meta({ examples: [2] }))
              .meta({ description: 'the list of vlans on which tunterm performs IGMP snooping' })
              .exactOptional(),
          })
          .exactOptional(),
        tunterm_ip_config: z
          .object({
            gateway: z.string().meta({ examples: ['10.2.1.254'] }),
            ip: z.string().meta({ description: 'untagged VLAN', examples: ['10.2.1.1'] }),
            netmask: z.string().meta({ examples: ['255.255.255.0'] }),
          })
          .meta({ description: 'ip configuration of the Mist Tunnel interface' })
          .exactOptional(),
        tunterm_monitoring: z.array(SiteTuntermMonitoringSchema).exactOptional(),
        tunterm_other_ip_configs: z
          .record(z.string(), z.object({ ip: z.string(), netmask: z.string() }))
          .meta({ description: 'ip configs by VLAN ID. The property key is the VLAN ID' })
          .exactOptional(),
        tunterm_port_config: z
          .object({
            downstream_ports: z
              .array(z.string())
              .meta({ description: 'list of ports to be used for downstream (to AP) purpose' })
              .exactOptional(),
            separate_upstream_downstream: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'weather to separate upstream / downstream ports. default is false where all ports will be used.',
              })
              .exactOptional(),
            upstream_port_vlan_id: z
              .int()
              .default(1)
              .meta({ description: 'native VLAN id for upstream ports', examples: [30] })
              .exactOptional(),
            upstream_ports: z
              .array(z.string())
              .meta({ description: 'list of ports to be used for upstrea purpose (to LAN)' })
              .exactOptional(),
          })
          .meta({ description: 'ethernet port configurations' })
          .exactOptional(),
        tunterm_registered: z.boolean().meta({ readOnly: true }).exactOptional(),
        tunterm_switch_config: z
          .looseObject({ enabled: z.boolean().exactOptional() })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['enabled'].includes(key) ||
                z
                  .object({
                    port_vlan_id: z.int().exactOptional(),
                    vlan_ids: z.array(z.union([z.int(), z.string()])).exactOptional(),
                  })
                  .safeParse(value).success,
            ),
          )
          .meta({ description: 'if custom vlan settings are desired' })
          .exactOptional(),
        versions: z
          .object({ mxagent: z.string().exactOptional(), tuntnerm: z.string().exactOptional() })
          .exactOptional(),
      }),
    )
    .output(MxedgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdMxedgesMxedgeId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMxedgesMxedgeIdSupport: t.procedure
    .input(z.object({ site_id: z.string(), mxedge_id: z.string() }))
    .output(
      z.object({
        created_time: z.int().exactOptional(),
        for_site: z.boolean().exactOptional(),
        id: z.string().exactOptional(),
        magic: z.string().exactOptional(),
        model: z.string().exactOptional(),
        modified_time: z.int().exactOptional(),
        mxagent_registered: z.boolean().exactOptional(),
        mxcluster_id: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        org_id: z.string().exactOptional(),
        services: z.array(z.string()).exactOptional(),
        site_id: z.string().exactOptional(),
        status: z.string().exactOptional(),
        tunterm_ip_config: z
          .object({
            gateway: z.string().exactOptional(),
            ip: z.string().exactOptional(),
            netmask: z.string().exactOptional(),
          })
          .exactOptional(),
        tunterm_port_config: z
          .object({
            downstream_ports: z.array(z.string()).exactOptional(),
            separate_upstream_downstream: z.boolean().exactOptional(),
            upstream_ports: z.array(z.string()).exactOptional(),
          })
          .exactOptional(),
        tunterm_registered: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdMxtunnelsMxtunnelIdPreemptAps: t.procedure
    .input(z.object({ site_id: z.string(), mxtunnel_id: z.string() }))
    .output(z.object({ preempted_aps: z.array(z.string()) }).meta({ description: '' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdOtherdevices: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vendor: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        model: z.string().exactOptional(),
        name: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
      }),
    )
    .output(z.array(DeviceOtherSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdPcaps: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        client_mac: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string(),
        results: z
          .array(
            z.object({
              ap_macs: z.array(z.string()).exactOptional(),
              timestamp: z.number(),
              type: z.string(),
              url: z.string(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdPcapsCapture: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z.object({
        ap_mac: z.string().nullable().exactOptional(),
        aps: z
          .array(z.string())
          .meta({ description: 'List of target APs to capture packets' })
          .exactOptional(),
        client_mac: z
          .string()
          .nullable()
          .meta({ examples: ['60a10a773412'] })
          .exactOptional(),
        duration: z
          .int()
          .meta({ examples: [300] })
          .exactOptional(),
        failed: z
          .array(z.string())
          .meta({ description: 'List of APs where configuration attempt failed' })
          .exactOptional(),
        gateways: z
          .array(z.string())
          .meta({
            description:
              'List of target Gateways to capture packets if a gateway capture type is specified',
          })
          .exactOptional(),
        id: z.uuid().meta({ description: 'unique id for the capture' }),
        includes_mcast: z.boolean().exactOptional(),
        max_num_packets: z
          .int()
          .meta({ description: 'max number of packets configured by user', examples: [1000] })
          .exactOptional(),
        max_pkt_len: z
          .int()
          .meta({ examples: [128] })
          .exactOptional(),
        num_packets: z
          .int()
          .meta({
            description:
              'total number of packets captured by all AP, not applicable for type [client, new_assoc]',
          })
          .exactOptional(),
        ok: z
          .array(z.string())
          .meta({ description: 'List of target APs successfully configured to capture packets' })
          .exactOptional(),
        radiotap_tcpdump_expression: z
          .string()
          .meta({
            description:
              'when `type`==`radiotap`, radiotap_tcpdump_expression expression provided by the user',
          })
          .exactOptional(),
        scan_tcpdump_expression: z
          .string()
          .meta({
            description: 'when `type`==`scan`, scan_tcpdump_expression provided by the user',
          })
          .exactOptional(),
        ssid: z.string().nullable().exactOptional(),
        started_time: z
          .int()
          .meta({ examples: [1435080709] })
          .exactOptional(),
        tcpdump_expression: z
          .string()
          .meta({ description: 'tcpdump expression provided by the user (common)' })
          .exactOptional(),
        type: z
          .enum(['new_assoc', 'client', 'wired', 'wireless', 'radiotap', 'gateway'])
          .meta({ examples: ['client'] }),
        wired_tcpdump_expression: z
          .string()
          .meta({
            description: 'when `type`==`wired`, wired_tcpdump_expression provided by the user',
          })
          .exactOptional(),
        wireless_tcpdump_expression: z
          .string()
          .meta({
            description:
              'when `type`==`‘wireless’`, wireless_tcpdump_expression provided by the user',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdPcapsCapture: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: CaptureSchema,
      }),
    )
    .output(
      z
        .object({
          ap_count: z.int().exactOptional(),
          aps: z.array(z.string()).exactOptional(),
          client_mac: z.string().nullable().exactOptional(),
          duration: z.number().exactOptional(),
          enabled: z.boolean().exactOptional(),
          expiry: z.number().exactOptional(),
          format: z.string().exactOptional(),
          id: z.uuid(),
          include_mcast: z.boolean().exactOptional(),
          invalid_aps: z.object({}).exactOptional(),
          max_pkt_len: z.int().exactOptional(),
          num_packets: z.int().exactOptional(),
          org_id: z.uuid(),
          raw: z.boolean().exactOptional(),
          site_id: z.uuid(),
          ssid: z.string().nullable().exactOptional(),
          tcpdump_parser_expression: z.string().nullable().exactOptional(),
          timestamp: z.number(),
          type: z.string(),
        })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdPcapsCapture: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdPsks: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        ssid: z.string().exactOptional(),
        role: z.string().exactOptional(),
        name: z.string().default('').exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
      }),
    )
    .output(z.array(PskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdPsks: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: z.array(PskSchema),
      }),
    )
    .output(z.array(PskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdPsks: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_sso_id: z
          .string()
          .meta({ description: 'sso id for psk created from psk portal', readOnly: true })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        email: z
          .string()
          .meta({ description: 'email to send psk expiring notifications to' })
          .exactOptional(),
        expire_time: z
          .int()
          .nullable()
          .default(null)
          .meta({
            description:
              'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
            examples: [1614990263],
          })
          .exactOptional(),
        expiry_notification_time: z
          .int()
          .meta({
            description:
              'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mac: z
          .string()
          .meta({
            description:
              'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
          })
          .exactOptional(),
        max_usage: z
          .int()
          .default(0)
          .meta({
            description:
              'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        note: z.string().exactOptional(),
        notify_expiry: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, reminder notification will be sent when psk is about to expire',
          })
          .exactOptional(),
        notify_on_create_or_edit: z
          .boolean()
          .meta({
            description: 'If set to true, notification will be sent when psk is created or edited',
          })
          .exactOptional(),
        old_passphrase: z
          .string()
          .meta({ description: 'previous passphrase of the PSK if it has been rotated' })
          .exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        passphrase: z
          .string()
          .min(8)
          .max(64)
          .meta({ description: 'passphrase of the PSK (8-63 character or 64 in hex)' }),
        role: z.string().min(0).max(32).exactOptional(),
        ssid: z.string().meta({ description: 'SSID this PSK should be applicable to' }),
        usage: z.enum(['multi', 'single']).default('multi').exactOptional(),
        vlan_id: z.int().meta({ description: 'VLAN for this PSK key' }).exactOptional(),
      }),
    )
    .output(PskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdPsksImport: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        body: z.array(PskSchema),
      }),
    )
    .output(z.array(PskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdPsksPskId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(PskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdPsksPskId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        admin_sso_id: z
          .string()
          .meta({ description: 'sso id for psk created from psk portal', readOnly: true })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        email: z
          .string()
          .meta({ description: 'email to send psk expiring notifications to' })
          .exactOptional(),
        expire_time: z
          .int()
          .nullable()
          .default(null)
          .meta({
            description:
              'Expire time for this PSK key (epoch time in seconds). Default `null` (as no expiration)',
            examples: [1614990263],
          })
          .exactOptional(),
        expiry_notification_time: z
          .int()
          .meta({
            description:
              'Number of days before psk is expired. Used as to when to start sending reminder notification when the psk is about to expire',
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mac: z
          .string()
          .meta({
            description:
              'if `usage`==`single`, the mac that this PSK ties to, empty if `auto-binding`',
          })
          .exactOptional(),
        max_usage: z
          .int()
          .default(0)
          .meta({
            description:
              'For Org PSK Only. Max concurrent users for this PSK key. Default is 0 (unlimited)',
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        note: z.string().exactOptional(),
        notify_expiry: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, reminder notification will be sent when psk is about to expire',
          })
          .exactOptional(),
        notify_on_create_or_edit: z
          .boolean()
          .meta({
            description: 'If set to true, notification will be sent when psk is created or edited',
          })
          .exactOptional(),
        old_passphrase: z
          .string()
          .meta({ description: 'previous passphrase of the PSK if it has been rotated' })
          .exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        passphrase: z
          .string()
          .min(8)
          .max(64)
          .meta({ description: 'passphrase of the PSK (8-63 character or 64 in hex)' }),
        role: z.string().min(0).max(32).exactOptional(),
        ssid: z.string().meta({ description: 'SSID this PSK should be applicable to' }),
        usage: z.enum(['multi', 'single']).default('multi').exactOptional(),
        vlan_id: z.int().meta({ description: 'VLAN for this PSK key' }).exactOptional(),
      }),
    )
    .output(PskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdPsksPskId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        psk_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRfdiags: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(z.array(RfdiagResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdRfdiags: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        duration: z
          .int()
          .max(180)
          .default(180)
          .meta({
            description: 'recording length in seconds, max is 180. Default value is also 180.',
          })
          .exactOptional(),
        mac: z
          .string()
          .meta({ description: 'if `type`==`client` or `asset`, mac of the device' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'name of the recording, the name of the sdk client would be a good default choice',
          }),
        sdkclient_id: z
          .uuid()
          .meta({ description: 'if `type`==`sdkclient`, sdkclient_id of this recording' })
          .exactOptional(),
        type: z
          .enum(['sdkclient', 'client', 'asset'])
          .meta({ description: 'sdkclient / client/ asset' }),
      }),
    )
    .output(RfdiagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRfdiagsRfdiagId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rfdiag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(RfdiagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdRfdiagsRfdiagId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rfdiag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        duration: z
          .int()
          .max(180)
          .default(180)
          .meta({
            description: 'recording length in seconds, max is 180. Default value is also 180.',
          })
          .exactOptional(),
        mac: z
          .string()
          .meta({ description: 'if `type`==`client` or `asset`, mac of the device' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'name of the recording, the name of the sdk client would be a good default choice',
          }),
        sdkclient_id: z
          .uuid()
          .meta({ description: 'if `type`==`sdkclient`, sdkclient_id of this recording' })
          .exactOptional(),
        type: z
          .enum(['sdkclient', 'client', 'asset'])
          .meta({ description: 'sdkclient / client/ asset' }),
      }),
    )
    .output(RfdiagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdRfdiagsRfdiagId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rfdiag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRfdiagsRfdiagIdDownload: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rfdiag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.file().meta({ description: 'File' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdRfdiagsRfdiagIdStop: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rfdiag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRoguesEventsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.enum(['bssid', 'ssid', 'ap', 'type']).default('bssid').exactOptional(),
        type: z.enum(['honeypot', 'lan', 'others', 'spoof']).exactOptional(),
        ssid: z.string().exactOptional(),
        bssid: z.string().exactOptional(),
        ap_mac: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        seen_on_lan: z.boolean().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRoguesEventsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        type: z.enum(['honeypot', 'lan', 'others', 'spoof']).exactOptional(),
        ssid: z.string().exactOptional(),
        bssid: z.string().exactOptional(),
        ap_mac: z.string().exactOptional(),
        channel: z.int().exactOptional(),
        seen_on_lan: z.boolean().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(EventsRogueSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRoguesRogueBssid: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rogue_bssid: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(z.object({ manufacture: z.string(), seen_as_client: z.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdRoguesRogueBssidDeauthClients: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rogue_bssid: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRrmCurrent: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(RrmSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRrmCurrentDevicesDeviceIdBandBand: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        band: z.enum(['24', '5', '6']),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({
              channel: z.int(),
              noise: z.number(),
              other_rssi: z
                .number()
                .meta({
                  description:
                    'the avg RSSI heard from other APs (that does NOT belongs to the same site)',
                })
                .exactOptional(),
              other_ssid: z
                .string()
                .meta({ description: 'SSID from other AP that we heard from with the max RSSI' })
                .exactOptional(),
              util_score: z
                .number()
                .meta({
                  description: 'utilization score, 0-1, lower means less utilization (cleaner RF)',
                }),
              util_score_non_wifi: z
                .number()
                .meta({
                  description:
                    'non-wifi utilization score, 0-1, lower means less utilization (cleaner RF)',
                }),
              util_score_other: z
                .number()
                .meta({
                  description:
                    'other utilization score, 0-1, lower means less utilization (cleaner RF)',
                }),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRrmEvents: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        band: z.enum(['24', '5', '6']),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z
          .string()
          .meta({
            description:
              'the link to query next set of results. value is null if no next page exists.',
          })
          .exactOptional(),
        results: z
          .array(
            z.object({
              ap_id: z.uuid(),
              band: z.enum(['24', '5', '6']).meta({ description: '' }),
              bandwidth: z
                .union([z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
                .meta({ description: 'channel width for the band' }),
              channel: z.int().meta({ description: 'channel for the band from rrm' }),
              event: z
                .enum([
                  'triggered-site-rrm',
                  'interference-ap-co-channel',
                  'rrm-radar',
                  'scheduled-site-rrm',
                  'interference-ap-non-wifi',
                  'radar-detected',
                  'neighbor-ap-down',
                  'neighbor-ap-recovered',
                ])
                .meta({
                  description:
                    'schedule-site-rrm / triggered-site-rrm / interference-ap-co-channel / rrm-radar',
                }),
              power: z.int().meta({ description: 'tx power of the radio' }),
              pre_bandwidth: z
                .union([z.literal(0), z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
                .meta({
                  description:
                    '(previously) channel width for the band , 0 means no previously available',
                }),
              pre_channel: z
                .int()
                .meta({
                  description: '(previously) channel for the band, 0 means no previously available',
                }),
              pre_power: z
                .number()
                .meta({
                  description:
                    '(previously) tx power of the radio, 0 means no previously available',
                }),
              pre_usage: z.string(),
              timestamp: z.number().meta({ description: 'timestamp of the event' }),
              usage: z.string(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdRrmOptimize: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        bands: z.array(z.string()).meta({ description: 'list of bands' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRssizones: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(RssizoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdRssizones: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        devices: z
          .array(
            z.object({
              device_id: z.uuid(),
              rssi: z.int().meta({ description: 'RSSI threshold' }),
            }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'List of devices and the respective RSSI values to be considered in the zone',
          }),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name of the zone' }).exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RssizoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdRssizonesRssizoneId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rssizone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.array(RssizoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdRssizonesRssizoneId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rssizone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        devices: z
          .array(
            z.object({
              device_id: z.uuid(),
              rssi: z.int().meta({ description: 'RSSI threshold' }),
            }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'List of devices and the respective RSSI values to be considered in the zone',
          }),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name of the zone' }).exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RssizoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdRssizonesRssizoneId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        rssizone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSetting: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(SiteSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdSetting: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        additional_config_cmds: z
          .array(z.string())
          .meta({
            description: 'additional CLI commands to append to the generated switches config ',
          })
          .exactOptional(),
        analytic: z
          .object({
            enabled: z
              .boolean()
              .default(false)
              .meta({ description: 'enable Advanced Analytic feature (using SUB-ANA license)' })
              .exactOptional(),
          })
          .exactOptional(),
        ap_matching: z
          .object({
            enabled: z.boolean().exactOptional(),
            rules: z
              .array(
                z.object({
                  match_model: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  port_config: z
                    .record(z.string(), ApPortConfigSchema)
                    .meta({
                      description: 'The property key is the interface(s) (e.g. "eth1,eth2")',
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        ap_port_config: z
          .object({
            model_specific: z
              .record(
                z.string(),
                z
                  .record(z.string(), ApPortConfigSchema)
                  .meta({ description: 'the property key is the interface(s) (e.g. "eth1,eth2")' }),
              )
              .meta({ description: 'the property key is the AP model (e.g "AP32")' })
              .exactOptional(),
          })
          .exactOptional(),
        auto_placement: z
          .object({
            orientation: z.number().exactOptional(),
            x: z.number().exactOptional(),
            y: z.number().exactOptional(),
          })
          .meta({
            description: "if we're able to determine its x/y/orientation, this will be populated",
          })
          .exactOptional(),
        auto_preemption: AutoPreemptionSchema.exactOptional(),
        auto_upgrade: SiteAutoUpgradeSchema.exactOptional(),
        blacklist_url: z.string().meta({ readOnly: true }).exactOptional(),
        ble_config: ApBleSchema.exactOptional(),
        config_auto_revert: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to enable ap auto config revert' })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        device_updown_threshold: z
          .int()
          .min(0)
          .max(30)
          .default(0)
          .meta({
            description:
              'sending AP_DISCONNECTED event in device-updowns only if AP_CONNECTED is not seen within the threshold, in minutes',
          })
          .exactOptional(),
        dns_servers: z
          .array(z.string())
          .meta({ description: 'list of NTP servers' })
          .exactOptional(),
        dns_suffix: z
          .array(z.string())
          .meta({ description: 'list of NTP servers' })
          .exactOptional(),
        enable_channel_144: z
          .boolean()
          .default(false)
          .meta({
            description: 'whether to enable channel 144 (some older clients may not support it)',
          })
          .exactOptional(),
        engagement: SiteEngagementSchema.exactOptional(),
        evpn_options: JunosEvpnOptionsSchema.exactOptional(),
        flags: z
          .record(z.string(), z.string())
          .meta({ description: 'name/val pair objects for location engine to use' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        gateway_additional_config_cmds: z
          .array(z.string())
          .meta({
            description:
              'additional CLI commands to append to the generated config for gateways\n\n**Note**: no check is done',
          })
          .exactOptional(),
        gateway_mgmt: SiteGatewaySchema.exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        led: ApLedSchema.exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        mxedge: z
          .object({
            mist_das: MxedgeDasSchema.exactOptional(),
            radsec: MxclusterRadsecSchema.exactOptional(),
          })
          .meta({ description: 'site mist edges form a cluster of radsecproxy servers' })
          .exactOptional(),
        mxedge_mgmt: MxedgeMgmtSchema.exactOptional(),
        mxtunnels: SiteMxtunnelSchema.exactOptional(),
        networks: z
          .record(z.string(), JunosNetworksSchema)
          .meta({ description: 'the property key is the network name' })
          .exactOptional(),
        ntp_servers: z
          .array(z.string())
          .meta({ description: 'list of NTP servers' })
          .exactOptional(),
        occupancy: SiteOccupancyAnalyticsSchema.exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        ospf_areas: z
          .record(z.string(), JunosOspfAreasSchema)
          .meta({ description: 'the property key is the OSPF area' })
          .exactOptional(),
        persist_config_on_device: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to store the config on AP' })
          .exactOptional(),
        port_usages: z
          .looseObject({ dynamic: JunosPortUsagesDynamicSchema.exactOptional() })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['dynamic'].includes(key) || JunosPortUsagesSchema.safeParse(value).success,
            ),
          )
          .meta({ description: 'the property key is the port usage name' })
          .exactOptional(),
        proxy: z
          .object({ url: z.string().exactOptional() })
          .meta({ description: 'Proxy Configuration for APs and Site Edges to talk to Mist' })
          .exactOptional(),
        radio_config: ApRadioSchema.exactOptional(),
        radius_config: JunosRadiusConfigSchema.exactOptional(),
        remote_syslog: RemoteSyslogSchema.exactOptional(),
        report_gatt: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether AP should periodically connect to BLE devices and report GATT device info (device name, manufacturer name, serial number, battery %, temperature, humidity)',
          })
          .exactOptional(),
        rogue: SiteRogueSchema.exactOptional(),
        rtsa: z
          .object({
            app_waking: z.boolean().default(false).exactOptional(),
            disable_dead_reckoning: z.boolean().exactOptional(),
            disable_pressure_sensor: z.boolean().exactOptional(),
            enabled: z.boolean().exactOptional(),
            track_asset: z
              .boolean()
              .meta({ description: 'asset tracking related' })
              .exactOptional(),
          })
          .meta({ description: 'managed mobility' })
          .exactOptional(),
        simple_alert: SimpleAlertSchema.exactOptional(),
        skyatp: z
          .object({
            enabled: z.boolean().exactOptional(),
            send_ip_mac_mapping: z.boolean().exactOptional(),
          })
          .exactOptional(),
        srx_app: z.object({ enabled: z.boolean().default(false).exactOptional() }).exactOptional(),
        ssh_keys: z
          .array(z.string())
          .meta({
            description:
              'when limit_ssh_access = true in Org Setting, list of SSH public keys provided by Mist Support to install onto APs (see Org:Setting)',
          })
          .exactOptional(),
        ssr: SiteSsrSchema.exactOptional(),
        status_portal: z
          .object({
            enabled: z.boolean().exactOptional(),
            hostnames: z.array(z.string()).exactOptional(),
          })
          .exactOptional(),
        switch_matching: z
          .object({
            additional_config_cmds: z
              .array(z.string())
              .meta({
                description:
                  'additional CLI commands to append if this rule matches\nNOTE: no check is done',
              })
              .exactOptional(),
            enabled: z.boolean().default(false).exactOptional(),
            rules: z
              .array(
                z.object({
                  additionalProperty: z
                    .string()
                    .meta({
                      description:
                        'Property key is `match_name[x:y]`, where x and y are the first and the last characters of the string to match. Value is the string to match.',
                    })
                    .exactOptional(),
                  match_model: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  port_config: z
                    .record(z.string(), z.object({ usage: z.string().exactOptional() }))
                    .meta({
                      description:
                        'Object key is a comma separated list of interface names or interface ranges (e.g. ge-0/0/0, ge-0/0/0-5)',
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        switch_mgmt: SiteSwitchSchema.exactOptional(),
        track_anonymous_devices: z
          .boolean()
          .default(false)
          .meta({
            description: 'whether to track anonymous BLE assets (requires ‘track_asset’ enabled)',
          })
          .exactOptional(),
        tunterm_monitoring: z.array(SiteTuntermMonitoringSchema).exactOptional(),
        tunterm_monitoring_disabled: z.boolean().exactOptional(),
        vars: z
          .record(z.string(), z.string().meta({ description: 'the property key is the var name' }))
          .exactOptional(),
        vna: z
          .object({
            enabled: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'enable Virtual Network Assistant (using SUB-VNA license). This applied to AP / Switch / Gateway',
              })
              .exactOptional(),
          })
          .exactOptional(),
        vrf_instances: z
          .record(z.string(), JunosVrfInstanceSchema)
          .meta({ description: 'the property key is the network name' })
          .exactOptional(),
        vrrp_groups: z
          .record(z.string(), JunosVrrpGroupSchema)
          .meta({ description: 'the property key is the vrrp group' })
          .exactOptional(),
        wan_vna: z.object({ enabled: z.boolean().default(false).exactOptional() }).exactOptional(),
        watched_station_url: z.string().meta({ readOnly: true }).exactOptional(),
        whitelist_url: z.string().meta({ readOnly: true }).exactOptional(),
        wids: SiteWidsSchema.exactOptional(),
        wifi: SiteWifiSchema.exactOptional(),
        wired_vna: z
          .object({ enabled: z.boolean().default(false).exactOptional() })
          .exactOptional(),
        zone_occupancy_alert: SiteZoneOccupancyAlertSchema.exactOptional(),
      }),
    )
    .output(SiteSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdSettingBlacklist: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        macs: z.array(z.string()),
      }),
    )
    .output(z.object({ macs: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdSettingBlacklist: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdSettingWatchedStation: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        macs: z.array(z.string()),
      }),
    )
    .output(z.object({ macs: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdSettingWatchedStation: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdSettingWhitelist: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        macs: z.array(z.string()),
      }),
    )
    .output(z.object({ macs: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdSettingWhitelist: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSkyatpEventsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum(['type', 'mac', 'device_mac', 'threat_level'])
          .default('type')
          .exactOptional(),
        type: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        device_mac: z.string().exactOptional(),
        threat_level: z.int().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSkyatpEventsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        type: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        device_mac: z.string().exactOptional(),
        threat_level: z.int().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(EventsSkyatpSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricClassifierClassifierSummary: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
        classifier: z.string(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(SleClassifierSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricClassifiers: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricHistogram: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(SleHistogramSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactSummary: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        fields: z
          .enum([
            'wlan',
            'device_type',
            'device_os',
            'band',
            'ap',
            'server',
            'mxedge',
            'switch',
            'client',
            'vlan',
            'interface',
            'chassis',
            'gateway',
            'peer_path',
            'gateway_zones',
          ])
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    )
    .output(SleImpactSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedApplications: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'switch', 'gateway']),
        scope_id: z.uuid(),
        metric: z.string(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    )
    .output(SleImpactedApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedAps: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.literal('site'),
        scope_id: z.uuid(),
        metric: z.string(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    )
    .output(SleImpactedApsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedChassis: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'switch', 'gateway']),
        scope_id: z.uuid(),
        metric: z.string(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    )
    .output(SleImpactedChassisSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedClients: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'switch', 'gateway']),
        scope_id: z.uuid(),
        metric: z.string(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    )
    .output(SleImpactedClientsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedGateways: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.literal('site'),
        scope_id: z.uuid(),
        metric: z.string(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    )
    .output(SleImpactedGatewaysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedInterfaces: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'switch', 'gateway']),
        scope_id: z.uuid(),
        metric: z.string(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    )
    .output(SleImpactedInterfacesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedSwitches: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.literal('site'),
        scope_id: z.uuid(),
        metric: z.string(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    )
    .output(SleImpactedSwitchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedUsers: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap']),
        scope_id: z.uuid(),
        metric: z.string(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        classifier: z.string().exactOptional(),
      }),
    )
    .output(SleImpactedUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricSummary: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(SleSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricThreshold: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
      }),
    )
    .output(SleThresholdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdSleScopeScopeIdMetricMetricThreshold: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
        default: z.number().meta({ readOnly: true }).exactOptional(),
        direction: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        maximum: z.number().exactOptional(),
        minimum: z.number().exactOptional(),
        threshold: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        units: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SleThresholdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdSleScopeScopeIdMetricMetricThreshold: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
        metric: z.string(),
        default: z.number().meta({ readOnly: true }).exactOptional(),
        direction: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        maximum: z.number().exactOptional(),
        minimum: z.number().exactOptional(),
        threshold: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        units: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SleThresholdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSleScopeScopeIdMetrics: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'ap', 'switch', 'gateway', 'client']),
        scope_id: z.string(),
      }),
    )
    .output(
      z
        .object({ enabled: z.array(z.string()), supported: z.array(z.string()) })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSsrUpgradeUpgradeId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        upgrade_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(
      z
        .object({
          channel: z.string().min(1),
          device_type: z.string().exactOptional(),
          id: z.string().min(1),
          status: z.string().min(1),
          targets: z.object({
            failed: z.array(z.string()),
            queued: z.array(z.string()),
            success: z.array(z.string()),
            upgrading: z.array(z.string()),
          }),
          versions: z.object({}),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdSsrDeviceIdUpgrade: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        channel: z
          .enum(['stable', 'beta', 'alpha'])
          .default('stable')
          .meta({ description: 'upgrade channel to follow' })
          .exactOptional(),
        reboot_at: z
          .int()
          .meta({
            description:
              'eboot start time in epoch seconds, default is start_time, -1 disables reboot',
          })
          .exactOptional(),
        start_time: z
          .int()
          .meta({
            description:
              '128T firmware download start time in epoch seconds, default is now, -1 disables download',
          })
          .exactOptional(),
        version: z
          .string()
          .min(1)
          .default('stable')
          .meta({ description: '128T firmware version to upgrade (e.g. 5.3.0-93)' }),
      }),
    )
    .output(SsrUpgradeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStats: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(StatsSiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsAppsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum([
            'ap',
            'wcid',
            'ssid',
            'wlan_id app',
            'device_mac',
            'src_ip',
            'port_id',
            'app',
            'category',
            'service',
          ])
          .exactOptional(),
        device_mac: z.string().exactOptional(),
        app: z.string().exactOptional(),
        wired: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsAssets: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(z.array(StatsAssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsAssetsAssetId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(StatsAssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsAssetsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum([
            'mac',
            'map_id',
            'ibeacon_uuid',
            'ibeacon_major',
            'ibeacon_minor',
            'eddystone_uid_namespace',
            'eddystone_uid_instance',
            'eddystone_url',
            'by',
            'name',
            'device_name',
          ])
          .default('map_id')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsAssetsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mac: z.string().exactOptional(),
        map_id: z.uuid().exactOptional(),
        ibeacon_uuid: z.uuid().exactOptional(),
        ibeacon_major: z.int().exactOptional(),
        ibeacon_minor: z.int().exactOptional(),
        eddystone_uid_namespace: z.string().exactOptional(),
        eddystone_uid_instance: z.string().exactOptional(),
        eddystone_url: z.string().exactOptional(),
        device_name: z.string().exactOptional(),
        by: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ap_mac: z.string().exactOptional(),
        beam: z.string().exactOptional(),
        rssi: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(StatsAssetSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsBeacons: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(z.array(StatsBeaconSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsBgpPeersCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        state: z.string().exactOptional(),
        distinct: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsBgpPeersSearch: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z.object({
        end: z.number().exactOptional(),
        limit: z.int().exactOptional(),
        results: z.array(StatsBgpSchema).exactOptional(),
        start: z.number().exactOptional(),
        total: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsCallsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distrinct: z.literal('mac').default('mac').exactOptional(),
        app: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsCallsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mac: z.string().exactOptional(),
        app: z
          .string()
          .meta({ examples: ['zoom'] })
          .exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.number().exactOptional(),
        limit: z.int().exactOptional(),
        next: z.string().exactOptional(),
        results: z.array(StatsCallSchema).exactOptional(),
        start: z.number().exactOptional(),
        total: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsClients: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wired: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(z.xor([StatsClientDetailSchema, StatsClientWiredSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsClientsClientMac: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        client_mac: z
          .string()
          .regex(/^[0-9a-fA-F]{12}$/)
          .meta({ examples: ['0000000000ab'] }),
        wired: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.xor([StatsClientDetailSchema, StatsClientWiredSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDevices: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        type: z.enum(['ap', 'switch', 'gateways', 'all']).default('ap').exactOptional(),
        status: z.enum(['all', 'connected', 'disconnected']).default('all').exactOptional(),
      }),
    )
    .output(
      z.array(z.union([StatsDeviceApSchema, StatsDeviceSwitchSchema, StatsDeviceGatewaySchema])),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDevicesDeviceId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.xor([StatsDeviceApSchema, StatsDeviceSwitchSchema, StatsDeviceGatewaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDevicesDeviceIdClients: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.array(StatsClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDiscoveredAssets: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(z.array(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDiscoveredSwitchMetricsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        scope: z.enum(['site', 'switch']).default('site').exactOptional(),
        type: z
          .enum([
            'inactive_wired_vlans',
            'switch_ap_affinity',
            'poe_compliance',
            'version_compliance',
          ])
          .exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.number(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z.array(
          z.object({
            details: z.object({}).exactOptional(),
            org_id: z.string().exactOptional(),
            scope: z.string().exactOptional(),
            score: z.int().exactOptional(),
            site_id: z.string().exactOptional(),
            timestamp: z.int().exactOptional(),
            type: z.string().exactOptional(),
          }),
        ),
        start: z.number(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDiscoveredSwitchesCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum(['system_name', 'version', 'model', 'mgmt_addr'])
          .default('system_name')
          .exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.number(),
        limit: z.int(),
        percentage: z.int(),
        results: z
          .array(z.object({ count: z.int(), system_name: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.number(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDiscoveredSwitchesMetrics: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        threshold: z.string().exactOptional(),
        system_name: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        inactive_wired_vlans: z.object({ details: z.object({}), score: z.number() }),
        poe_compliance: z.object({
          details: z.object({ total_aps: z.int(), total_power: z.number() }),
          score: z.number(),
        }),
        switch_ap_affinity: z.object({
          details: z.object({ system_name: z.array(z.string()), threshold: z.number() }),
          score: z.number(),
        }),
        version_compliance: z.object({
          details: z.object({
            major_versions: z
              .array(
                z.object({
                  major_count: z.number(),
                  model: z.string(),
                  system_names: z.array(z.string()).exactOptional(),
                }),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
            total_switch_count: z.int(),
          }),
          score: z.number(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsDiscoveredSwitchesSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        adopted: z.boolean().exactOptional(),
        system_name: z.string().exactOptional(),
        hostname: z.string().exactOptional(),
        vendor: z.string().exactOptional(),
        model: z.string().exactOptional(),
        version: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.number(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(
            z.object({
              adopted: z.boolean().exactOptional(),
              aps: z
                .array(
                  z.object({
                    hostname: z.string().exactOptional(),
                    mac: z.string().exactOptional(),
                    poe_status: z.boolean().exactOptional(),
                    port: z.string().exactOptional(),
                    port_id: z.string().exactOptional(),
                    power_draw: z.number().exactOptional(),
                    when: z.string().exactOptional(),
                  }),
                )
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
              chassis_id: z.array(z.string()).exactOptional(),
              for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
              model: z.string(),
              org_id: z.uuid(),
              site_id: z.uuid(),
              system_desc: z.string(),
              system_name: z.string(),
              timestamp: z.number(),
              vendor: z.string(),
              version: z.string(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.number(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsFilteredAssets: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
      }),
    )
    .output(z.array(AssetOfInterestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsGatewaysMetrics: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z.object({
        config_success: z
          .number()
          .meta({ description: 'config success score', examples: [99.9] })
          .exactOptional(),
        version_compliance: z
          .object({
            major_version: z
              .record(
                z.string(),
                z.object({
                  major_count: z.int().exactOptional(),
                  major_version: z
                    .string()
                    .meta({ examples: ['19.4R2-S1.2'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            score: z
              .number()
              .meta({ examples: [99.9] })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['gateway'] })
              .exactOptional(),
          })
          .meta({ description: 'version compliance score, major version for gateway, type' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsMapsMapIdClients: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(z.array(StatsClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsMapsMapIdDiscoveredAssets: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.array(StatsAssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsMapsMapIdSdkclients: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.array(StatsSdkclientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsMapsMapIdUnconnectedClients: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.array(StatsUnconnectedClientsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsMxedges: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(StatsMxedgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsMxedgesMxedgeId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        mxedge_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(StatsMxedgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsPortsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum([
            'port_id',
            'port_mac',
            'full_duplex',
            'mac',
            'neighbor_mac',
            'neighbor_port_desc',
            'neighbor_system_name',
            'poe_disabled',
            'poe_mode',
            'poe_on',
            'speed',
            'up',
          ])
          .default('mac')
          .exactOptional(),
        full_duplex: z.boolean().exactOptional(),
        mac: z.string().exactOptional(),
        neighbor_mac: z.string().exactOptional(),
        neighbor_port_desc: z.string().exactOptional(),
        neighbor_system_name: z.string().exactOptional(),
        poe_disabled: z.boolean().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_on: z.boolean().exactOptional(),
        port_id: z.string().exactOptional(),
        port_mac: z.string().exactOptional(),
        power_draw: z.number().exactOptional(),
        tx_pkts: z.int().exactOptional(),
        rx_pkts: z.int().exactOptional(),
        rx_bytes: z.int().exactOptional(),
        tx_bps: z.int().exactOptional(),
        rx_bps: z.int().exactOptional(),
        tx_mcast_pkts: z.int().exactOptional(),
        tx_bcast_pkts: z.int().exactOptional(),
        rx_mcast_pkts: z.int().exactOptional(),
        rx_bcast_pkts: z.int().exactOptional(),
        speed: z.int().exactOptional(),
        stp_state: z
          .enum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'])
          .exactOptional(),
        stp_role: z
          .enum(['designated', 'backup', 'alternate', 'root', 'root-prevented'])
          .exactOptional(),
        auth_state: z.enum(['init', 'authenticated', 'authenticating', 'held']).exactOptional(),
        up: z.boolean().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(z.object({ count: z.int(), mac: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsPortsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        full_duplex: z.boolean().exactOptional(),
        mac: z.string().exactOptional(),
        neighbor_mac: z.string().exactOptional(),
        neighbor_port_desc: z.string().exactOptional(),
        neighbor_system_name: z.string().exactOptional(),
        poe_disabled: z.boolean().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_on: z.boolean().exactOptional(),
        port_id: z.string().exactOptional(),
        port_mac: z.string().exactOptional(),
        power_draw: z.number().exactOptional(),
        tx_pkts: z.int().exactOptional(),
        rx_pkts: z.int().exactOptional(),
        rx_bytes: z.int().exactOptional(),
        tx_bps: z.int().exactOptional(),
        rx_bps: z.int().exactOptional(),
        tx_errors: z.int().exactOptional(),
        rx_errors: z.int().exactOptional(),
        tx_mcast_pkts: z.int().exactOptional(),
        tx_bcast_pkts: z.int().exactOptional(),
        rx_mcast_pkts: z.int().exactOptional(),
        rx_bcast_pkts: z.int().exactOptional(),
        speed: z.int().exactOptional(),
        mac_limit: z.int().exactOptional(),
        mac_count: z.int().exactOptional(),
        up: z.boolean().exactOptional(),
        stp_state: z
          .enum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'])
          .exactOptional(),
        stp_role: z
          .enum(['designated', 'backup', 'alternate', 'root', 'root-prevented'])
          .exactOptional(),
        xcvr_part_number: z.string().exactOptional(),
        auth_state: z.enum(['init', 'authenticated', 'authenticating', 'held']).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        results: z.array(StatsSwitchPortSchema),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsSdkclientsSdkclientId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        sdkclient_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(StatsSdkclientDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsSwitchPortsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z
          .enum([
            'port_id',
            'port_mac',
            'full_duplex',
            'mac',
            'neighbor_mac',
            'neighbor_port_desc',
            'neighbor_system_name',
            'poe_disabled',
            'poe_mode',
            'poe_on',
            'speed',
            'up',
          ])
          .default('mac')
          .exactOptional(),
        full_duplex: z.boolean().exactOptional(),
        mac: z.string().exactOptional(),
        neighbor_mac: z.string().exactOptional(),
        neighbor_port_desc: z.string().exactOptional(),
        neighbor_system_name: z.string().exactOptional(),
        poe_disabled: z.boolean().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_on: z.boolean().exactOptional(),
        port_id: z.string().exactOptional(),
        port_mac: z.string().exactOptional(),
        power_draw: z.number().exactOptional(),
        tx_pkts: z.int().exactOptional(),
        rx_pkts: z.int().exactOptional(),
        rx_bytes: z.int().exactOptional(),
        tx_bps: z.int().exactOptional(),
        rx_bps: z.int().exactOptional(),
        tx_mcast_pkts: z.int().exactOptional(),
        tx_bcast_pkts: z.int().exactOptional(),
        rx_mcast_pkts: z.int().exactOptional(),
        rx_bcast_pkts: z.int().exactOptional(),
        speed: z.int().exactOptional(),
        stp_state: z
          .enum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'])
          .exactOptional(),
        stp_role: z
          .enum(['designated', 'backup', 'alternate', 'root', 'root-prevented'])
          .exactOptional(),
        auth_state: z.enum(['init', 'authenticated', 'authenticating', 'held']).exactOptional(),
        up: z.boolean().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(z.object({ count: z.int(), mac: z.string() }))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsSwitchPortsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        full_duplex: z.boolean().exactOptional(),
        mac: z.string().exactOptional(),
        neighbor_mac: z.string().exactOptional(),
        neighbor_port_desc: z.string().exactOptional(),
        neighbor_system_name: z.string().exactOptional(),
        poe_disabled: z.boolean().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_on: z.boolean().exactOptional(),
        port_id: z.string().exactOptional(),
        port_mac: z.string().exactOptional(),
        power_draw: z.number().exactOptional(),
        tx_pkts: z.int().exactOptional(),
        rx_pkts: z.int().exactOptional(),
        rx_bytes: z.int().exactOptional(),
        tx_bps: z.int().exactOptional(),
        rx_bps: z.int().exactOptional(),
        tx_mcast_pkts: z.int().exactOptional(),
        tx_bcast_pkts: z.int().exactOptional(),
        rx_mcast_pkts: z.int().exactOptional(),
        rx_bcast_pkts: z.int().exactOptional(),
        speed: z.int().exactOptional(),
        stp_state: z
          .enum(['forwarding', 'blocking', 'learning', 'listening', 'disabled'])
          .exactOptional(),
        stp_role: z
          .enum(['designated', 'backup', 'alternate', 'root', 'root-prevented'])
          .exactOptional(),
        auth_state: z.enum(['init', 'authenticated', 'authenticating', 'held']).exactOptional(),
        up: z.boolean().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        limit: z.int(),
        results: z.array(StatsSwitchPortSchema),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsSwitchesMetrics: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z.object({
        version_compliance: z
          .object({
            details: z
              .object({
                major_versions: z
                  .array(
                    z.object({
                      major_count: z.int().exactOptional(),
                      major_version: z.string().exactOptional(),
                      model: z.string().exactOptional(),
                      system_names: z.array(z.object({})).exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            score: z.int().exactOptional(),
            total_switch_count: z.int().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsWxrules: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(StatsWxruleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsZones: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        map_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(StatsZoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdStatsZoneTypeZoneId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_type: z.enum(['zones', 'rssizones']),
        zone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(StatsZoneDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdSubscriptions: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdSubscriptions: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdSyntheticTest: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z.object({
        end_time: z.int().exactOptional(),
        id: z.string().exactOptional(),
        report_url: z.string().exactOptional(),
        start_time: z.int().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdSyntheticTest: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        email: z.string().exactOptional(),
      }),
    )
    .output(z.object({ email: z.string().exactOptional(), id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdUisettings: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(CurdUiSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdUisettings: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }),
        defaultScopeId: z.string().exactOptional(),
        defaultScopeType: z.string().exactOptional(),
        defaultTimeRange: z
          .object({
            end: z.int().exactOptional(),
            endDate: z.string().exactOptional(),
            interval: z.string().exactOptional(),
            name: z.string().exactOptional(),
            shortName: z.string().exactOptional(),
            start: z.int().exactOptional(),
            usePreset: z.boolean().exactOptional(),
          })
          .exactOptional(),
        description: z.string(),
        for_site: z.boolean().meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        isCustomDataboard: z.boolean().exactOptional(),
        isScopeLinked: z.boolean().exactOptional(),
        isTimeRangeLinked: z.boolean().exactOptional(),
        modified_time: z.number().meta({ readOnly: true }),
        name: z.string().exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }),
        purpose: z.string(),
        tiles: z
          .array(
            z.object({
              chartBand: z.string().exactOptional(),
              chartColor: z.string().exactOptional(),
              chartDirection: z.string().exactOptional(),
              chartRankBy: z.string().exactOptional(),
              chartType: z.string().exactOptional(),
              colspan: z.int().exactOptional(),
              column: z.int().exactOptional(),
              hideEmptyRows: z.boolean().exactOptional(),
              id: z.string().exactOptional(),
              metric: z.object({ apiName: z.string().exactOptional() }).exactOptional(),
              name: z.string().exactOptional(),
              row: z.int().exactOptional(),
              rowspan: z.int().exactOptional(),
              scopeId: z.string().exactOptional(),
              scopeType: z.string().exactOptional(),
              sortedColumns: z.any().exactOptional(),
              timeRange: z
                .object({
                  end: z.number().exactOptional(),
                  endDate: z.string().exactOptional(),
                  interval: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  shortName: z.string().exactOptional(),
                  start: z.int().exactOptional(),
                  usePreset: z.boolean().exactOptional(),
                })
                .exactOptional(),
              trendType: z.string().exactOptional(),
              vizType: z.string().exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(CurdUiSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdUisettingsDerived: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(CurdUiSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdUisettingsUisettingId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        uisetting_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(CurdUiSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdUisettingsUisettingId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        uisetting_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }),
        defaultScopeId: z.string().exactOptional(),
        defaultScopeType: z.string().exactOptional(),
        defaultTimeRange: z
          .object({
            end: z.int().exactOptional(),
            endDate: z.string().exactOptional(),
            interval: z.string().exactOptional(),
            name: z.string().exactOptional(),
            shortName: z.string().exactOptional(),
            start: z.int().exactOptional(),
            usePreset: z.boolean().exactOptional(),
          })
          .exactOptional(),
        description: z.string(),
        for_site: z.boolean().meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        isCustomDataboard: z.boolean().exactOptional(),
        isScopeLinked: z.boolean().exactOptional(),
        isTimeRangeLinked: z.boolean().exactOptional(),
        modified_time: z.number().meta({ readOnly: true }),
        name: z.string().exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }),
        purpose: z.string(),
        tiles: z
          .array(
            z.object({
              chartBand: z.string().exactOptional(),
              chartColor: z.string().exactOptional(),
              chartDirection: z.string().exactOptional(),
              chartRankBy: z.string().exactOptional(),
              chartType: z.string().exactOptional(),
              colspan: z.int().exactOptional(),
              column: z.int().exactOptional(),
              hideEmptyRows: z.boolean().exactOptional(),
              id: z.string().exactOptional(),
              metric: z.object({ apiName: z.string().exactOptional() }).exactOptional(),
              name: z.string().exactOptional(),
              row: z.int().exactOptional(),
              rowspan: z.int().exactOptional(),
              scopeId: z.string().exactOptional(),
              scopeType: z.string().exactOptional(),
              sortedColumns: z.any().exactOptional(),
              timeRange: z
                .object({
                  end: z.number().exactOptional(),
                  endDate: z.string().exactOptional(),
                  interval: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  shortName: z.string().exactOptional(),
                  start: z.int().exactOptional(),
                  usePreset: z.boolean().exactOptional(),
                })
                .exactOptional(),
              trendType: z.string().exactOptional(),
              vizType: z.string().exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(CurdUiSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdUisettingsUisettingId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        uisetting_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdVbeacons: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(VbeaconSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdVbeacons: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        major: z.int().meta({ description: 'bluetooth tag major' }).exactOptional(),
        map_id: z.uuid().meta({ description: 'map where the device belongs to' }).exactOptional(),
        message: z
          .string()
          .meta({
            description: 'a message that can be displayed when the sdkclient gets near the vbeacon',
          })
          .exactOptional(),
        minor: z.int().meta({ description: 'bluetooth tag minor' }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name / label of the device' }).exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        power: z
          .int()
          .min(-30)
          .max(100)
          .default(4)
          .meta({
            description:
              'required if `power_mode`==`custom`, -30 - 100, in dBm. For default power_mode, power = 4 dBm.',
          })
          .exactOptional(),
        power_mode: z
          .enum(['default', 'custom'])
          .default('default')
          .meta({ description: 'default / custom' })
          .exactOptional(),
        url: z.string().meta({ description: 'URL to show, optional' }).exactOptional(),
        uuid: z.uuid().meta({ description: 'bluetooth tag UUID' }).exactOptional(),
        wayfinding_nodename: z
          .string()
          .meta({ description: 'the name to be used in wayfinding_path or wayfinding_grid blob' })
          .exactOptional(),
        x: z.number().meta({ description: 'x in pixel' }).exactOptional(),
        y: z.number().meta({ description: 'y in pixel' }).exactOptional(),
      }),
    )
    .output(VbeaconSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdVbeaconsVbeaconId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vbeacon_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(VbeaconSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdVbeaconsVbeaconId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vbeacon_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        major: z.int().meta({ description: 'bluetooth tag major' }).exactOptional(),
        map_id: z.uuid().meta({ description: 'map where the device belongs to' }).exactOptional(),
        message: z
          .string()
          .meta({
            description: 'a message that can be displayed when the sdkclient gets near the vbeacon',
          })
          .exactOptional(),
        minor: z.int().meta({ description: 'bluetooth tag minor' }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'name / label of the device' }).exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        power: z
          .int()
          .min(-30)
          .max(100)
          .default(4)
          .meta({
            description:
              'required if `power_mode`==`custom`, -30 - 100, in dBm. For default power_mode, power = 4 dBm.',
          })
          .exactOptional(),
        power_mode: z
          .enum(['default', 'custom'])
          .default('default')
          .meta({ description: 'default / custom' })
          .exactOptional(),
        url: z.string().meta({ description: 'URL to show, optional' }).exactOptional(),
        uuid: z.uuid().meta({ description: 'bluetooth tag UUID' }).exactOptional(),
        wayfinding_nodename: z
          .string()
          .meta({ description: 'the name to be used in wayfinding_path or wayfinding_grid blob' })
          .exactOptional(),
        x: z.number().meta({ description: 'x in pixel' }).exactOptional(),
        y: z.number().meta({ description: 'y in pixel' }).exactOptional(),
      }),
    )
    .output(VbeaconSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdVbeaconsVbeaconId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        vbeacon_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWebhooks: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdWebhooks: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'whether webhook is enabled' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        headers: z
          .object({})
          .nullable()
          .meta({
            description:
              'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().nullable().meta({ description: 'name of the webhook' }).exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        secret: z
          .string()
          .nullable()
          .meta({
            description:
              'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
          })
          .exactOptional(),
        splunk_token: z
          .string()
          .nullable()
          .meta({
            description:
              'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
          })
          .exactOptional(),
        topics: z
          .array(
            z.enum([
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
            ]),
          )
          .default([])
          .meta({
            description:
              'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
          })
          .exactOptional(),
        type: z
          .enum(['http-post', 'splunk'])
          .nullable()
          .meta({ description: 'http-post (default) / splunk / google-pubsub / aws-sns' })
          .exactOptional(),
        url: z.string().nullable().exactOptional(),
        verify_cert: z
          .boolean()
          .default(false)
          .meta({ description: 'when url uses HTTPS, whether to verify the certificate' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWebhooksWebhookId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdWebhooksWebhookId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'whether webhook is enabled' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        headers: z
          .object({})
          .nullable()
          .meta({
            description:
              'custom headers : the headers name and value must be string, total bytes of headers name and value must be less than 1000',
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().nullable().meta({ description: 'name of the webhook' }).exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        secret: z
          .string()
          .nullable()
          .meta({
            description:
              'only if `type`=`http-post`\nwhen `secret` is provided, two HTTP headers will be added:\n  * X-Mist-Signature-v2: HMAC_SHA256(secret, body)\n  * X-Mist-Signature: HMAC_SHA1(secret, body)',
          })
          .exactOptional(),
        splunk_token: z
          .string()
          .nullable()
          .meta({
            description:
              'splunk token (If splunk_token is not defined for a type Splunk webhook, it will not send, regardless if the webhook receiver is configured to accept it.)',
          })
          .exactOptional(),
        topics: z
          .array(
            z.enum([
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
            ]),
          )
          .default([])
          .meta({
            description:
              'N.B. For org webhooks, only device-events/alarms/audits/client-join/client-sessions/nac-sessions topics are supported.',
          })
          .exactOptional(),
        type: z
          .enum(['http-post', 'splunk'])
          .nullable()
          .meta({ description: 'http-post (default) / splunk / google-pubsub / aws-sns' })
          .exactOptional(),
        url: z.string().nullable().exactOptional(),
        verify_cert: z
          .boolean()
          .default(false)
          .meta({ description: 'when url uses HTTPS, whether to verify the certificate' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdWebhooksWebhookId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdWebhooksWebhookIdPing: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        webhook_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWiredClientsCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        distinct: z.enum(['port_id', 'vlan', 'mac']).default('mac').exactOptional(),
        mac: z.string().exactOptional(),
        device_mac: z.string().exactOptional(),
        port_id: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        distinct: z.string(),
        end: z.int(),
        limit: z.int(),
        results: z
          .array(
            z
              .looseObject({ count: z.int() })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) => ['count'].includes(key) || z.string().safeParse(value).success,
                ),
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWiredClientsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        device_mac: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        port_id: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
        'ip address': z
          .ipv4()
          .meta({ examples: ['192.168.1.1'] })
          .exactOptional(),
        manufacture: z.string().exactOptional(),
        text: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.number(),
        limit: z.int(),
        next: z.string().exactOptional(),
        results: z
          .array(WiredClientResponseSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.number(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWlans: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(WlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdWlans: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        acct_interim_interval: z
          .int()
          .min(0)
          .max(65535)
          .default(0)
          .meta({
            description:
              'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
          })
          .exactOptional(),
        acct_servers: z
          .array(AcctServerSchema)
          .meta({
            description:
              'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
          })
          .exactOptional(),
        airwatch: WlanAirwatchSchema.exactOptional(),
        allow_ipv6_ndp: z
          .boolean()
          .default(true)
          .meta({
            description:
              'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
          })
          .exactOptional(),
        allow_mdns: z
          .boolean()
          .default(false)
          .meta({
            description:
              'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
          })
          .exactOptional(),
        allow_ssdp: z
          .boolean()
          .default(false)
          .meta({ description: 'only applicable when `limit_bcast`==`tru`e, which allows SSDP' })
          .exactOptional(),
        ap_ids: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'list of device ids' })
          .exactOptional(),
        app_limit: z
          .object({
            apps: z
              .object({})
              .meta({
                description:
                  'map from app key to bandwidth in kbps. app key defined in Get Application List',
              })
              .exactOptional(),
            enabled: z.boolean().exactOptional(),
            wxtag_ids: z
              .object({})
              .meta({
                description: 'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps',
              })
              .exactOptional(),
          })
          .meta({ description: 'bandwidth limiting for apps (applies to up/down)' })
          .exactOptional(),
        app_qos: WlanAppQosSchema.exactOptional(),
        apply_to: z.enum(['site', 'wxtags', 'aps']).nullable().exactOptional(),
        arp_filter: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to enable smart arp filter' })
          .exactOptional(),
        auth: WlanAuthSchema.exactOptional(),
        auth_server_selection: z
          .enum(['ordered', 'unordered'])
          .nullable()
          .default('ordered')
          .meta({
            description: 'When ordered, AP will prefer and go back to the first server if possible',
          })
          .exactOptional(),
        auth_servers: z
          .array(AuthServerSchema)
          .meta({
            description:
              'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
          })
          .exactOptional(),
        auth_servers_nas_id: z
          .string()
          .nullable()
          .meta({
            description:
              'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
          })
          .exactOptional(),
        auth_servers_nas_ip: z
          .string()
          .nullable()
          .meta({ description: 'optional, NAS-IP-ADDRESS to use' })
          .exactOptional(),
        auth_servers_retries: z
          .int()
          .default(2)
          .meta({ description: 'radius auth session retries' })
          .exactOptional(),
        auth_servers_timeout: z
          .int()
          .default(5)
          .meta({ description: 'radius auth session timeout' })
          .exactOptional(),
        band: z
          .string()
          .meta({
            description:
              '`band` is deprecated and kept for backward compability. Use bands instead',
            deprecated: true,
          })
          .exactOptional(),
        band_steer: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to enable band_steering, this works only when band==both' })
          .exactOptional(),
        band_steer_force_band5: z
          .boolean()
          .default(false)
          .meta({ description: 'force dual-band capable client to connect to 5G' })
          .exactOptional(),
        bands: z
          .array(z.enum(['24', '5', '6']))
          .default(['24', '5'])
          .meta({ description: 'list of radios that the wlan should apply to' })
          .exactOptional(),
        block_blacklist_clients: z
          .boolean()
          .meta({
            description: 'whether to block the clients in the blacklist (up to first 256 macs)',
          })
          .exactOptional(),
        bonjour: WlanBonjourSchema.exactOptional(),
        cisco_cwa: WlanCiscoCwaSchema.exactOptional(),
        client_limit_down: z.int().meta({ description: 'kbps' }).exactOptional(),
        client_limit_down_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if downlink limiting per-client is enabled' })
          .exactOptional(),
        client_limit_up: z.int().meta({ description: 'kbps' }).exactOptional(),
        client_limit_up_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if uplink limiting per-client is enabled' })
          .exactOptional(),
        coa_servers: z
          .array(CoaServerSchema)
          .nullable()
          .meta({ description: 'list of COA (change of authorization) servers, optional' })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        disable_11ax: z
          .boolean()
          .default(false)
          .meta({ description: 'some old WLAN drivers may not be compatible' })
          .exactOptional(),
        disable_ht_vht_rates: z
          .boolean()
          .default(false)
          .meta({ description: 'to disable ht or vht rates' })
          .exactOptional(),
        disable_uapsd: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable U-APSD' })
          .exactOptional(),
        disable_v1_roam_notify: z
          .boolean()
          .default(true)
          .meta({ description: 'disable sending v2 roam notification messages' })
          .exactOptional(),
        disable_v2_roam_notify: z
          .boolean()
          .default(false)
          .meta({ description: 'disable sending v2 roam notification messages' })
          .exactOptional(),
        disable_wmm: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable WMM' })
          .exactOptional(),
        dns_server_rewrite: z
          .object({
            enabled: z.boolean().exactOptional(),
            radius_groups: z
              .object({})
              .meta({
                description: 'map between radius_group and the desired DNS server (IPv4 only)',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
          })
          .exactOptional(),
        dtim: z.int().default(2).exactOptional(),
        dynamic_psk: z
          .object({
            default_psk: z
              .string()
              .min(8)
              .max(63)
              .meta({
                description: 'default PSK to use if cloud WLC is not available, 8-63 characters',
              })
              .exactOptional(),
            default_vlan_id: z.int().nullable().exactOptional(),
            enabled: z.boolean().exactOptional(),
            source: z.enum(['radius', 'cloud_psks']).default('radius').exactOptional(),
            vlan_ids: z.array(z.int().min(1).max(4094).nullable()).exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
          })
          .exactOptional(),
        dynamic_vlan: z
          .object({
            default_vlan_id: z
              .int()
              .min(1)
              .max(4094)
              .nullable()
              .default(999)
              .meta({ description: 'vlan_id to use when there’s no match from RADIUS' })
              .exactOptional(),
            enabled: z
              .boolean()
              .default(false)
              .meta({ description: 'whether to enable dynamic vlan' })
              .exactOptional(),
            local_vlan_ids: z
              .array(z.int().min(1).max(4094).nullable())
              .meta({ description: 'vlan_ids to be locally bridged' })
              .exactOptional(),
            type: z
              .enum(['standard', 'airespace-interface-name'])
              .nullable()
              .meta({
                description:
                  'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
              })
              .exactOptional(),
            vlans: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'for 802.1x' })
          .exactOptional(),
        enable_local_keycaching: z
          .boolean()
          .default(false)
          .meta({ description: 'enable AP-AP keycaching via multicast' })
          .exactOptional(),
        enable_wireless_bridging: z
          .boolean()
          .meta({
            description:
              'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'if this wlan is enabled' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        hide_ssid: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to hide SSID in beacon' })
          .exactOptional(),
        hostname_ie: z
          .boolean()
          .default(false)
          .meta({ description: 'include hostname inside IE in AP beacons / probe responses' })
          .exactOptional(),
        hotspot20: WlanHotspot20Schema.exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        interface: z
          .enum(['all', 'eth0', 'eth1', 'eth2', 'eth3', 'wxtunnel', 'mxtunnel', 'site_mxedge'])
          .default('all')
          .meta({ description: 'where this WLAN will be connected to' })
          .exactOptional(),
        isolation: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to allow clients to talk to each other' })
          .exactOptional(),
        l2_isolation: z
          .boolean()
          .default(false)
          .meta({
            description:
              'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
          })
          .exactOptional(),
        legacy_overds: z
          .boolean()
          .meta({
            description:
              'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
          })
          .exactOptional(),
        limit_bcast: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
          })
          .exactOptional(),
        limit_probe_response: z
          .boolean()
          .meta({ description: 'limit probe response base on some heuristic rules' })
          .exactOptional(),
        max_idletime: z
          .int()
          .min(60)
          .max(86400)
          .default(1800)
          .meta({ description: 'max idle time in seconds' })
          .exactOptional(),
        mist_nac: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description:
                  'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
              })
              .exactOptional(),
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mxtunnel: z
          .object({})
          .meta({
            description:
              'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
          })
          .exactOptional(),
        mxtunnel_id: z
          .uuid()
          .nullable()
          .meta({ description: 'when `interface`=`mxtunnel`, id of the Mist Tunnel' })
          .exactOptional(),
        mxtunnel_name: z
          .string()
          .nullable()
          .default('default')
          .meta({
            description:
              'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
          })
          .exactOptional(),
        no_static_dns: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to only allow client to use DNS that we’ve learned from DHCP response',
          })
          .exactOptional(),
        no_static_ip: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to only allow client that we’ve learned from DHCP exchange to talk',
          })
          .exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        portal: WlanPortalSchema.exactOptional(),
        portal_allowed_hostnames: z
          .array(z.string())
          .meta({ description: 'list of hostnames without http(s):// (matched by substring)' })
          .exactOptional(),
        portal_allowed_subnets: z
          .array(z.string())
          .meta({ description: 'list of CIDRs' })
          .exactOptional(),
        portal_api_secret: z
          .string()
          .nullable()
          .meta({
            description:
              'api secret (auto-generated) that can be used to sign guest authorization requests',
          })
          .exactOptional(),
        portal_denied_hostnames: z
          .array(z.string())
          .meta({
            description:
              'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
          })
          .exactOptional(),
        portal_image: z
          .url()
          .nullable()
          .meta({ description: 'Url of portal background image' })
          .exactOptional(),
        portal_sso_url: z.string().nullable().exactOptional(),
        portal_template_url: z
          .string()
          .nullable()
          .meta({
            description:
              'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
          })
          .exactOptional(),
        qos: z
          .object({
            class: z
              .enum(['background', 'best_effort', 'video', 'voice'])
              .default('best_effort')
              .exactOptional(),
            overwrite: z
              .boolean()
              .default(false)
              .meta({ description: 'whether to overwrite QoS' })
              .exactOptional(),
          })
          .exactOptional(),
        radsec: RadsecSchema.exactOptional(),
        rateset: z
          .object({
            '5': WlanDataratesSchema.exactOptional(),
            '24': WlanDataratesSchema.exactOptional(),
          })
          .exactOptional(),
        roam_mode: z
          .enum(['none', 'NONE', 'OKC', '11r'])
          .nullable()
          .default('none')
          .exactOptional(),
        schedule: z
          .object({
            enabled: z.boolean().default(false).exactOptional(),
            hours: z
              .object({})
              .meta({
                description:
                  'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
              })
              .exactOptional(),
          })
          .meta({ description: 'WLAN operating schedule, default is disabled' })
          .exactOptional(),
        sle_excluded: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to exclude this WLAN from SLE metrics' })
          .exactOptional(),
        ssid: z.string().meta({ description: 'the name of the SSID' }),
        template_id: z.uuid().nullable().exactOptional(),
        thumbnail: z
          .url()
          .nullable()
          .meta({ description: 'Url of portal background image thumbnail' })
          .exactOptional(),
        use_eapol_v1: z
          .boolean()
          .default(false)
          .meta({
            description:
              'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
          })
          .exactOptional(),
        vlan_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if vlan tagging is enabled' })
          .exactOptional(),
        vlan_id: z.int().min(1).max(4094).nullable().exactOptional(),
        vlan_ids: z
          .array(z.int().min(1).max(4094).nullable())
          .meta({ description: 'list of VLAN ids' })
          .exactOptional(),
        vlan_pooling: z
          .boolean()
          .default(false)
          .meta({
            description:
              'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
          })
          .exactOptional(),
        wlan_limit_down: z.int().meta({ description: 'kbps' }).exactOptional(),
        wlan_limit_down_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if downlink limiting for whole wlan is enabled' })
          .exactOptional(),
        wlan_limit_up: z.int().meta({ description: 'kbps' }).exactOptional(),
        wlan_limit_up_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if uplink limiting for whole wlan is enabled' })
          .exactOptional(),
        wxtag_ids: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'list of wxtag_ids' })
          .exactOptional(),
        wxtunnel_id: z
          .string()
          .nullable()
          .meta({ description: 'when `interface`=`wxtunnel`, id of the WXLAN Tunnel' })
          .exactOptional(),
        wxtunnel_remote_id: z
          .string()
          .nullable()
          .meta({ description: 'when `interface`=`wxtunnel`, remote tunnel identifier' })
          .exactOptional(),
      }),
    )
    .output(WlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWlansDerived: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        resolve: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(WlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWlansWlanId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(WlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdWlansWlanId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        acct_interim_interval: z
          .int()
          .min(0)
          .max(65535)
          .default(0)
          .meta({
            description:
              'how frequently should interim accounting be reported, 60-65535. default is 0 (use one specified in Access-Accept request from RADIUS Server). Very frequent messages can affect the performance of the radius server, 600 and up is recommended when enabled',
          })
          .exactOptional(),
        acct_servers: z
          .array(AcctServerSchema)
          .meta({
            description:
              'list of RADIUS accounting servers, optional, order matters where the first one is treated as primary',
          })
          .exactOptional(),
        airwatch: WlanAirwatchSchema.exactOptional(),
        allow_ipv6_ndp: z
          .boolean()
          .default(true)
          .meta({
            description:
              'only applicable when limit_bcast==true, which allows or disallows ipv6 Neighbor Discovery packets to go through',
          })
          .exactOptional(),
        allow_mdns: z
          .boolean()
          .default(false)
          .meta({
            description:
              'only applicable when limit_bcast==true, which allows mDNS / Bonjour packets to go through',
          })
          .exactOptional(),
        allow_ssdp: z
          .boolean()
          .default(false)
          .meta({ description: 'only applicable when `limit_bcast`==`tru`e, which allows SSDP' })
          .exactOptional(),
        ap_ids: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'list of device ids' })
          .exactOptional(),
        app_limit: z
          .object({
            apps: z
              .object({})
              .meta({
                description:
                  'map from app key to bandwidth in kbps. app key defined in Get Application List',
              })
              .exactOptional(),
            enabled: z.boolean().exactOptional(),
            wxtag_ids: z
              .object({})
              .meta({
                description: 'map from wxtag_id of Hostname Wxlan Tags to bandwidth in kbps',
              })
              .exactOptional(),
          })
          .meta({ description: 'bandwidth limiting for apps (applies to up/down)' })
          .exactOptional(),
        app_qos: WlanAppQosSchema.exactOptional(),
        apply_to: z.enum(['site', 'wxtags', 'aps']).nullable().exactOptional(),
        arp_filter: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to enable smart arp filter' })
          .exactOptional(),
        auth: WlanAuthSchema.exactOptional(),
        auth_server_selection: z
          .enum(['ordered', 'unordered'])
          .nullable()
          .default('ordered')
          .meta({
            description: 'When ordered, AP will prefer and go back to the first server if possible',
          })
          .exactOptional(),
        auth_servers: z
          .array(AuthServerSchema)
          .meta({
            description:
              'list of RADIUS authentication servers, at least one is needed if `auth type`==`eap`, order matters where the first one is treated as primary',
          })
          .exactOptional(),
        auth_servers_nas_id: z
          .string()
          .nullable()
          .meta({
            description:
              'optional, up to 48 bytes, will be dynamically generated if not provided. used only for authentication servers',
          })
          .exactOptional(),
        auth_servers_nas_ip: z
          .string()
          .nullable()
          .meta({ description: 'optional, NAS-IP-ADDRESS to use' })
          .exactOptional(),
        auth_servers_retries: z
          .int()
          .default(2)
          .meta({ description: 'radius auth session retries' })
          .exactOptional(),
        auth_servers_timeout: z
          .int()
          .default(5)
          .meta({ description: 'radius auth session timeout' })
          .exactOptional(),
        band: z
          .string()
          .meta({
            description:
              '`band` is deprecated and kept for backward compability. Use bands instead',
            deprecated: true,
          })
          .exactOptional(),
        band_steer: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to enable band_steering, this works only when band==both' })
          .exactOptional(),
        band_steer_force_band5: z
          .boolean()
          .default(false)
          .meta({ description: 'force dual-band capable client to connect to 5G' })
          .exactOptional(),
        bands: z
          .array(z.enum(['24', '5', '6']))
          .default(['24', '5'])
          .meta({ description: 'list of radios that the wlan should apply to' })
          .exactOptional(),
        block_blacklist_clients: z
          .boolean()
          .meta({
            description: 'whether to block the clients in the blacklist (up to first 256 macs)',
          })
          .exactOptional(),
        bonjour: WlanBonjourSchema.exactOptional(),
        cisco_cwa: WlanCiscoCwaSchema.exactOptional(),
        client_limit_down: z.int().meta({ description: 'kbps' }).exactOptional(),
        client_limit_down_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if downlink limiting per-client is enabled' })
          .exactOptional(),
        client_limit_up: z.int().meta({ description: 'kbps' }).exactOptional(),
        client_limit_up_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if uplink limiting per-client is enabled' })
          .exactOptional(),
        coa_servers: z
          .array(CoaServerSchema)
          .nullable()
          .meta({ description: 'list of COA (change of authorization) servers, optional' })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        disable_11ax: z
          .boolean()
          .default(false)
          .meta({ description: 'some old WLAN drivers may not be compatible' })
          .exactOptional(),
        disable_ht_vht_rates: z
          .boolean()
          .default(false)
          .meta({ description: 'to disable ht or vht rates' })
          .exactOptional(),
        disable_uapsd: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable U-APSD' })
          .exactOptional(),
        disable_v1_roam_notify: z
          .boolean()
          .default(true)
          .meta({ description: 'disable sending v2 roam notification messages' })
          .exactOptional(),
        disable_v2_roam_notify: z
          .boolean()
          .default(false)
          .meta({ description: 'disable sending v2 roam notification messages' })
          .exactOptional(),
        disable_wmm: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to disable WMM' })
          .exactOptional(),
        dns_server_rewrite: z
          .object({
            enabled: z.boolean().exactOptional(),
            radius_groups: z
              .object({})
              .meta({
                description: 'map between radius_group and the desired DNS server (IPv4 only)',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'for radius_group-based DNS server (rewrite DNS request depending on the Group RADIUS server returns)',
          })
          .exactOptional(),
        dtim: z.int().default(2).exactOptional(),
        dynamic_psk: z
          .object({
            default_psk: z
              .string()
              .min(8)
              .max(63)
              .meta({
                description: 'default PSK to use if cloud WLC is not available, 8-63 characters',
              })
              .exactOptional(),
            default_vlan_id: z.int().nullable().exactOptional(),
            enabled: z.boolean().exactOptional(),
            source: z.enum(['radius', 'cloud_psks']).default('radius').exactOptional(),
            vlan_ids: z.array(z.int().min(1).max(4094).nullable()).exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'for dynamic PSK where we get per-user PSK from Radius\ndynamic_psk allows PSK to be selected at runtime depending on context (wlan/site/user/...) thus following configurations are assumed (currently)\n- PSK will come from RADIUS server\n- AP sends client MAC as username ans password (i.e. `enable_mac_auth` is assumed)\n- AP sends BSSID:SSID as Caller-Station-ID\n- `auth_servers` is required\n- PSK will come from cloud WLC if source is cloud_psks\n- default_psk will be used if cloud WLC is not available\n- `multi_psk_only` and `psk` is ignored\n- `pairwise` can only be wpa2-ccmp (for now, wpa3 support on the roadmap)',
          })
          .exactOptional(),
        dynamic_vlan: z
          .object({
            default_vlan_id: z
              .int()
              .min(1)
              .max(4094)
              .nullable()
              .default(999)
              .meta({ description: 'vlan_id to use when there’s no match from RADIUS' })
              .exactOptional(),
            enabled: z
              .boolean()
              .default(false)
              .meta({ description: 'whether to enable dynamic vlan' })
              .exactOptional(),
            local_vlan_ids: z
              .array(z.int().min(1).max(4094).nullable())
              .meta({ description: 'vlan_ids to be locally bridged' })
              .exactOptional(),
            type: z
              .enum(['standard', 'airespace-interface-name'])
              .nullable()
              .meta({
                description:
                  'standard (using Tunnel-Private-Group-ID, widely supported), airespace-interface-name (Airespace/Cisco)',
              })
              .exactOptional(),
            vlans: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'map between vlan_id (as string) to airespace interface names (comma-separated) or null for stndard mapping',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'for 802.1x' })
          .exactOptional(),
        enable_local_keycaching: z
          .boolean()
          .default(false)
          .meta({ description: 'enable AP-AP keycaching via multicast' })
          .exactOptional(),
        enable_wireless_bridging: z
          .boolean()
          .meta({
            description:
              'whether to enable wireless bridging, which allows more broadcast packets to go through\n(allows forwarding of DHCP response to client not associated with the AP)',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'if this wlan is enabled' })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        hide_ssid: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to hide SSID in beacon' })
          .exactOptional(),
        hostname_ie: z
          .boolean()
          .default(false)
          .meta({ description: 'include hostname inside IE in AP beacons / probe responses' })
          .exactOptional(),
        hotspot20: WlanHotspot20Schema.exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        interface: z
          .enum(['all', 'eth0', 'eth1', 'eth2', 'eth3', 'wxtunnel', 'mxtunnel', 'site_mxedge'])
          .default('all')
          .meta({ description: 'where this WLAN will be connected to' })
          .exactOptional(),
        isolation: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to allow clients to talk to each other' })
          .exactOptional(),
        l2_isolation: z
          .boolean()
          .default(false)
          .meta({
            description:
              'if isolation is enabled, whether to deny clients to talk to L2 on the LAN',
          })
          .exactOptional(),
        legacy_overds: z
          .boolean()
          .meta({
            description:
              'legacy devices requires the Over-DS (for Fast BSS Transition) bit set (while our chip doesn’t support it). Warning! Enabling this will cause problem for iOS devices.',
          })
          .exactOptional(),
        limit_bcast: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to limit broadcast packets going to wireless (i.e. only allow certain bcast packets to go through)',
          })
          .exactOptional(),
        limit_probe_response: z
          .boolean()
          .meta({ description: 'limit probe response base on some heuristic rules' })
          .exactOptional(),
        max_idletime: z
          .int()
          .min(60)
          .max(86400)
          .default(1800)
          .meta({ description: 'max idle time in seconds' })
          .exactOptional(),
        mist_nac: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description:
                  'when enabled:\n* `auth_servers` is ignored\n* `acct_servers` is ignored\n* `auth_servers_*` are ignored\n* `coa_servers` is ignored\n* `radsec` is ignored',
              })
              .exactOptional(),
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        msp_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        mxtunnel: z
          .object({})
          .meta({
            description:
              'when `interface`=`site_medge`, the definition of the Mist Tunnels (key is the name)',
          })
          .exactOptional(),
        mxtunnel_id: z
          .uuid()
          .nullable()
          .meta({ description: 'when `interface`=`mxtunnel`, id of the Mist Tunnel' })
          .exactOptional(),
        mxtunnel_name: z
          .string()
          .nullable()
          .default('default')
          .meta({
            description:
              'when `interface`=`site_medge`, name of the mxtunnel that in mxtunnels under Site Setting',
          })
          .exactOptional(),
        no_static_dns: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to only allow client to use DNS that we’ve learned from DHCP response',
          })
          .exactOptional(),
        no_static_ip: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether to only allow client that we’ve learned from DHCP exchange to talk',
          })
          .exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        portal: WlanPortalSchema.exactOptional(),
        portal_allowed_hostnames: z
          .array(z.string())
          .meta({ description: 'list of hostnames without http(s):// (matched by substring)' })
          .exactOptional(),
        portal_allowed_subnets: z
          .array(z.string())
          .meta({ description: 'list of CIDRs' })
          .exactOptional(),
        portal_api_secret: z
          .string()
          .nullable()
          .meta({
            description:
              'api secret (auto-generated) that can be used to sign guest authorization requests',
          })
          .exactOptional(),
        portal_denied_hostnames: z
          .array(z.string())
          .meta({
            description:
              'list of hostnames without http(s):// (matched by substring), this takes precedence over portal_allowed_hostnames',
          })
          .exactOptional(),
        portal_image: z
          .url()
          .nullable()
          .meta({ description: 'Url of portal background image' })
          .exactOptional(),
        portal_sso_url: z.string().nullable().exactOptional(),
        portal_template_url: z
          .string()
          .nullable()
          .meta({
            description:
              'N.B portal_template will be forked out of wlan objects soon. To fetch portal_template, please query portal_template_url. To update portal_template, use Wlan Portal Template.',
          })
          .exactOptional(),
        qos: z
          .object({
            class: z
              .enum(['background', 'best_effort', 'video', 'voice'])
              .default('best_effort')
              .exactOptional(),
            overwrite: z
              .boolean()
              .default(false)
              .meta({ description: 'whether to overwrite QoS' })
              .exactOptional(),
          })
          .exactOptional(),
        radsec: RadsecSchema.exactOptional(),
        rateset: z
          .object({
            '5': WlanDataratesSchema.exactOptional(),
            '24': WlanDataratesSchema.exactOptional(),
          })
          .exactOptional(),
        roam_mode: z
          .enum(['none', 'NONE', 'OKC', '11r'])
          .nullable()
          .default('none')
          .exactOptional(),
        schedule: z
          .object({
            enabled: z.boolean().default(false).exactOptional(),
            hours: z
              .object({})
              .meta({
                description:
                  'time ranges, the key is mon / tue / wed / thu / fri / sat / sun, the value is time range in “HH:MM-HH:MM” (24-hour format), the minimum resolution is 30 minute',
              })
              .exactOptional(),
          })
          .meta({ description: 'WLAN operating schedule, default is disabled' })
          .exactOptional(),
        sle_excluded: z
          .boolean()
          .default(false)
          .meta({ description: 'whether to exclude this WLAN from SLE metrics' })
          .exactOptional(),
        ssid: z.string().meta({ description: 'the name of the SSID' }),
        template_id: z.uuid().nullable().exactOptional(),
        thumbnail: z
          .url()
          .nullable()
          .meta({ description: 'Url of portal background image thumbnail' })
          .exactOptional(),
        use_eapol_v1: z
          .boolean()
          .default(false)
          .meta({
            description:
              'if `auth.type`==’eap’ or ‘psk’, should only be set for legacy client, such as pre-2004, 802.11b devices',
          })
          .exactOptional(),
        vlan_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if vlan tagging is enabled' })
          .exactOptional(),
        vlan_id: z.int().min(1).max(4094).nullable().exactOptional(),
        vlan_ids: z
          .array(z.int().min(1).max(4094).nullable())
          .meta({ description: 'list of VLAN ids' })
          .exactOptional(),
        vlan_pooling: z
          .boolean()
          .default(false)
          .meta({
            description:
              'vlan pooling allows AP to place client on different VLAN using a deterministic algorithm',
          })
          .exactOptional(),
        wlan_limit_down: z.int().meta({ description: 'kbps' }).exactOptional(),
        wlan_limit_down_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if downlink limiting for whole wlan is enabled' })
          .exactOptional(),
        wlan_limit_up: z.int().meta({ description: 'kbps' }).exactOptional(),
        wlan_limit_up_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'if uplink limiting for whole wlan is enabled' })
          .exactOptional(),
        wxtag_ids: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'list of wxtag_ids' })
          .exactOptional(),
        wxtunnel_id: z
          .string()
          .nullable()
          .meta({ description: 'when `interface`=`wxtunnel`, id of the WXLAN Tunnel' })
          .exactOptional(),
        wxtunnel_remote_id: z
          .string()
          .nullable()
          .meta({ description: 'when `interface`=`wxtunnel`, remote tunnel identifier' })
          .exactOptional(),
      }),
    )
    .output(WlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdWlansWlanId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdWlansWlanIdPortalImage: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdWlansWlanIdPortalTemplate: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wlan_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        accessCodeAlternateEmail: z
          .string()
          .meta({ description: '“Please provide valid alternate email”' })
          .exactOptional(),
        alignment: z
          .string()
          .meta({ description: 'defines alignment on portal. “left” is default.' })
          .exactOptional(),
        authButtonAmazon: z
          .string()
          .meta({ description: 'label for Amazon auth button' })
          .exactOptional(),
        authButtonAzure: z
          .string()
          .meta({ description: 'label for Azure auth button' })
          .exactOptional(),
        authButtonEmail: z
          .string()
          .meta({ description: 'label for Email auth button' })
          .exactOptional(),
        authButtonFacebook: z
          .string()
          .meta({ description: 'label for Facebook auth button' })
          .exactOptional(),
        authButtonGoogle: z
          .string()
          .meta({ description: 'label for Google auth button' })
          .exactOptional(),
        authButtonMicrosoft: z
          .string()
          .meta({ description: 'label for Microsoft auth button' })
          .exactOptional(),
        authButtonPassphrase: z
          .string()
          .meta({ description: 'label for passphrase auth button' })
          .exactOptional(),
        authButtonSms: z
          .string()
          .meta({ description: 'label for SMS auth button' })
          .exactOptional(),
        authButtonSponsor: z
          .string()
          .meta({ description: 'label for Sponsor auth button' })
          .exactOptional(),
        authLabel: z.string().meta({ description: '“Connect to WiFi with”' }).exactOptional(),
        backLink: z
          .string()
          .meta({ description: 'label of the link to go back to /logon' })
          .exactOptional(),
        color: z.string().meta({ description: '“#1074bc”' }).exactOptional(),
        colorDark: z.string().meta({ description: '“#0b5183”' }).exactOptional(),
        colorLight: z.string().meta({ description: '“#3589c6”' }).exactOptional(),
        company: z
          .boolean()
          .default(false)
          .meta({ description: 'whether company field is required' })
          .exactOptional(),
        companyError: z
          .string()
          .meta({ description: 'error message when company not provided' })
          .exactOptional(),
        companyLabel: z.string().meta({ description: 'label of company field' }).exactOptional(),
        email: z
          .boolean()
          .default(false)
          .meta({ description: 'whether email field is required' })
          .exactOptional(),
        emailAccessDomainError: z
          .string()
          .meta({
            description:
              'error message when a user has valid social login but doesn’t match specified email domains.',
          })
          .exactOptional(),
        emailCancel: z
          .string()
          .meta({ description: 'Label for cancel confirmation code submission using email auth' })
          .exactOptional(),
        emailCodeCancel: z.string().exactOptional(),
        emailCodeError: z
          .string()
          .meta({ description: '“Please provide valid alternate email”' })
          .exactOptional(),
        emailCodeFieldLabel: z
          .string()
          .meta({ description: '“Confirmation Code”' })
          .exactOptional(),
        emailCodeMessage: z
          .string()
          .meta({ description: '“Enter the access number that was sent to your email address.”' })
          .exactOptional(),
        emailCodeSubmit: z.string().meta({ description: '“Sign In' }).exactOptional(),
        emailCodeTitle: z.string().meta({ description: '“Access Code”' }).exactOptional(),
        emailError: z
          .string()
          .meta({ description: 'error message when email not provided' })
          .exactOptional(),
        emailFieldLabel: z
          .string()
          .meta({ description: '“Enter your email address”' })
          .exactOptional(),
        emailLabel: z.string().meta({ description: 'label of email field' }).exactOptional(),
        emailMessage: z
          .string()
          .meta({
            description:
              '“We will email you an authentication code which you can use to connect to the WiFi network.”',
          })
          .exactOptional(),
        emailSubmit: z
          .string()
          .meta({ description: 'Label for confirmation code submit button using email auth' })
          .exactOptional(),
        emailTitle: z.string().meta({ description: '“Sign in with Email”' }).exactOptional(),
        field1: z.boolean().meta({ description: 'whether to ask field1' }).exactOptional(),
        field1Error: z
          .string()
          .meta({ description: 'error message when field1 not provided' })
          .exactOptional(),
        field1Label: z.string().meta({ description: 'label of field1' }).exactOptional(),
        field1Required: z
          .boolean()
          .meta({ description: 'whether field1 is required field' })
          .exactOptional(),
        field2: z.boolean().meta({ description: 'whether to ask field2' }).exactOptional(),
        field2Error: z
          .string()
          .meta({ description: 'error message when field2 not provided' })
          .exactOptional(),
        field2Label: z.string().meta({ description: 'label of field2' }).exactOptional(),
        field2Required: z
          .boolean()
          .meta({ description: 'whether field2 is required field' })
          .exactOptional(),
        field3: z.boolean().meta({ description: 'whether to ask field3' }).exactOptional(),
        field3Error: z
          .string()
          .meta({ description: 'error message when field3 not provided' })
          .exactOptional(),
        field3Label: z.string().meta({ description: 'label of field3' }).exactOptional(),
        field3Required: z
          .boolean()
          .meta({ description: 'whether field3 is required field' })
          .exactOptional(),
        field4: z.boolean().meta({ description: 'whether to ask field4' }).exactOptional(),
        field4Error: z
          .string()
          .meta({ description: 'error message when field4 not provided' })
          .exactOptional(),
        field4Label: z.string().meta({ description: 'label of field4' }).exactOptional(),
        field4Required: z
          .boolean()
          .meta({ description: 'whether field4 is required field' })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: '“Please enjoy the complimentary Wifi”' })
          .exactOptional(),
        name: z
          .boolean()
          .default(false)
          .meta({ description: 'whether name field is required' })
          .exactOptional(),
        nameError: z
          .string()
          .meta({ description: 'error message when name not provided' })
          .exactOptional(),
        nameLabel: z.string().meta({ description: 'label of name field' }).exactOptional(),
        optout: z
          .boolean()
          .meta({ description: 'whether to display “Do Not Store My Personal Information”' })
          .exactOptional(),
        optoutLabel: z
          .string()
          .meta({ description: 'label for “Do Not Store My Personal Information”' })
          .exactOptional(),
        pageTitle: z.string().meta({ description: '“Welcome”' }),
        passphraseCancel: z.string().meta({ description: '“Cancel”' }).exactOptional(),
        passphraseError: z
          .string()
          .meta({ description: 'error message when invalid passphrase is provided' })
          .exactOptional(),
        passphraseLabel: z.string().meta({ description: 'Passphrase' }).exactOptional(),
        passphraseMessage: z
          .string()
          .meta({ description: '“Login using passphrase”' })
          .exactOptional(),
        passphraseSubmit: z.string().meta({ description: '“Sign in”' }).exactOptional(),
        passphraseTitle: z
          .string()
          .meta({ description: 'Title for passphrase details page' })
          .exactOptional(),
        poweredBy: z
          .boolean()
          .default(true)
          .meta({ description: 'whether to show “Powered by Mist”' })
          .exactOptional(),
        requiredFieldLabel: z
          .string()
          .meta({ description: 'label to denote required field' })
          .exactOptional(),
        signInLabel: z
          .string()
          .meta({ description: 'label of the button to /signin' })
          .exactOptional(),
        smsCarrierDefault: z.string().meta({ description: '“Please Select”' }).exactOptional(),
        smsCarrierError: z
          .string()
          .meta({ description: '“Please select a mobile carrier”' })
          .exactOptional(),
        smsCarrierFieldLabel: z
          .string()
          .meta({ description: 'label for mobile carrier drop-down list' })
          .exactOptional(),
        smsCodeCancel: z
          .string()
          .meta({ description: 'Label for cancel confirmation code submission' })
          .exactOptional(),
        smsCodeError: z
          .string()
          .meta({ description: 'error message when confirmation code is invalid' })
          .exactOptional(),
        smsCodeFieldLabel: z.string().meta({ description: '“Confirmation Code”' }).exactOptional(),
        smsCodeMessage: z
          .string()
          .meta({ description: '“Enter the confirmation code”' })
          .exactOptional(),
        smsCodeSubmit: z
          .string()
          .meta({ description: 'Label for confirmation code submit button' })
          .exactOptional(),
        smsCodeTitle: z.string().meta({ description: '“Access Code”' }).exactOptional(),
        smsCountryFieldLabel: z.string().meta({ description: '“Country Code”' }).exactOptional(),
        smsCountryFormat: z.string().meta({ description: '“+1”' }).exactOptional(),
        smsHaveAccessCode: z
          .string()
          .meta({ description: 'Label for checkbox to specify that the user has access code' })
          .exactOptional(),
        smsMessageFormat: z
          .string()
          .meta({
            description:
              'format of access code sms message. {{code}} and {{duration}} are place holders and should be retained as is.',
          })
          .exactOptional(),
        smsNumberCancel: z
          .string()
          .meta({ description: 'label for canceling mobile details for SMS auth' })
          .exactOptional(),
        smsNumberError: z.string().meta({ description: '“Invalid Mobile Number”' }).exactOptional(),
        smsNumberFieldLabel: z
          .string()
          .meta({ description: 'label for field to provide mobile number' })
          .exactOptional(),
        smsNumberFormat: z
          .string()
          .meta({ description: '“2125551212 (digits only)”' })
          .exactOptional(),
        smsNumberMessage: z
          .string()
          .meta({
            description:
              '“We will send an access code to your mobile number which you can use to connect to the WiFi network. Message and data rates may apply.”',
          })
          .exactOptional(),
        smsNumberSubmit: z
          .string()
          .meta({ description: 'label for submit button for code generation' })
          .exactOptional(),
        smsNumberTitle: z
          .string()
          .meta({ description: 'Title for phone number details' })
          .exactOptional(),
        smsUsernameFormat: z.string().meta({ description: '“username”' }).exactOptional(),
        smsValidityDuration: z
          .int()
          .meta({
            description: 'how long confirmation code should be considered valid (in minutes)',
          })
          .exactOptional(),
        sponsorBackLink: z
          .string()
          .meta({ description: '“Go back and edit request form”' })
          .exactOptional(),
        sponsorCancel: z.string().meta({ description: '“Cancel”' }).exactOptional(),
        sponsorEmail: z.string().meta({ description: 'label for Sponsor Email' }).exactOptional(),
        sponsorEmailError: z
          .string()
          .meta({ description: '“Please provide valid sponsor email”' })
          .exactOptional(),
        sponsorEmailTemplate: z
          .string()
          .meta({
            description:
              'html template to replace/override default sponsor email template\n\nSponsor Email Template supports following template variables: \n * `approve_url`: Renders URL to approve the request; optionally &minutes=N query param can be appended to change the Authorization period of the guest, where N is a valid integer denoting number of minutes a guest remains authorized\n * `deny_url`: Renders URL to reject the request\n * `guest_email`: Renders Email ID of the guest\n * `guest_name`: Renders Name of the guest\n * `field1`: Renders value of the Custom Field 1\n * `field2`: Renders value of the Custom Field 2\n * `sponsor_link_validity_duration`: Renders validity time of the request (i.e. Approve/Deny URL)\n * `auth_expire_minutes`: Renders Wlan-level configured Guest Authorization Expiration time period (in minutes), If not configured then default (1 day in minutes)\n',
          })
          .exactOptional(),
        sponsorInfoApproved: z
          .string()
          .meta({ description: '“Your request was approved by”' })
          .exactOptional(),
        sponsorInfoDenied: z
          .string()
          .meta({ description: '“Your request was denied by”' })
          .exactOptional(),
        sponsorInfoPending: z
          .string()
          .meta({ description: '“Your notification has been sent to”' })
          .exactOptional(),
        sponsorName: z.string().meta({ description: 'label for Sponsor Name' }).exactOptional(),
        sponsorNameError: z
          .string()
          .meta({ description: '“Please provide sponsor’s name”' })
          .exactOptional(),
        sponsorNotePending: z
          .string()
          .meta({ description: '“Please wait for them to acknowledge.”' })
          .exactOptional(),
        sponsorRequestAccess: z
          .string()
          .meta({
            description:
              '‘submit button label request Wifi Access and notify sponsor about guest request',
          })
          .exactOptional(),
        sponsorSelectEmail: z.string().meta({ description: '“Select Sponsor”' }).exactOptional(),
        sponsorStatusApproved: z
          .string()
          .meta({ description: 'text to display if sponsor approves request' })
          .exactOptional(),
        sponsorStatusDenied: z
          .string()
          .meta({ description: 'text to display when sponsor denies request' })
          .exactOptional(),
        sponsorStatusPending: z
          .string()
          .meta({ description: 'text to display if request is still pending' })
          .exactOptional(),
        sponsorSubmit: z
          .string()
          .meta({ description: 'submit button label to notify sponsor about guest request' })
          .exactOptional(),
        sponsorsError: z
          .string()
          .meta({ description: '“Please select a sponsor”' })
          .exactOptional(),
        sponsorsInfoApproved: z
          .string()
          .meta({ description: '“Your request was approved”' })
          .exactOptional(),
        sponsorsInfoDenied: z
          .string()
          .meta({ description: '“Your request was denied”' })
          .exactOptional(),
        sponsorsInfoPending: z
          .string()
          .meta({ description: '“Your notification has been sent to the sponsors”' })
          .exactOptional(),
        tos: z.boolean().default(true).exactOptional(),
        tosAcceptLabel: z
          .string()
          .meta({ description: 'prefix of the label of the link to go to /tos' })
          .exactOptional(),
        tosError: z
          .string()
          .meta({ description: 'error message when tos not accepted' })
          .exactOptional(),
        tosLink: z
          .string()
          .meta({ description: 'label of the link to go to /tos' })
          .exactOptional(),
        tosText: z.string().meta({ description: 'text of the Terms of Service' }).exactOptional(),
      }),
    )
    .output(PortalTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxrules: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(WxlanRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdWxrules: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        action: z
          .enum(['allow', 'block'])
          .meta({ description: 'type of action, allow / block' })
          .exactOptional(),
        blocked_apps: z
          .array(z.string())
          .meta({
            description:
              'blocked apps (always blocking, ignoring action), the key of Get Application List',
          })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        dst_allow_wxtags: z
          .array(z.string())
          .meta({ description: 'tag list to indicate these tags are allowed access' })
          .exactOptional(),
        dst_deny_wxtags: z
          .array(z.string())
          .meta({ description: 'tag list to indicate these tags are blocked access' })
          .exactOptional(),
        enabled: z.boolean().default(true).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        order: z
          .number()
          .meta({
            description:
              'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
          }),
        org_id: z.uuid().exactOptional(),
        src_wxtags: z
          .array(z.string())
          .meta({ description: 'tag list to determine if this rule would match' }),
      }),
    )
    .output(WxlanRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxrulesDerived: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(WxlanRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxrulesWxrulesId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(WxlanRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdWxrulesWxrulesId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        action: z
          .enum(['allow', 'block'])
          .meta({ description: 'type of action, allow / block' })
          .exactOptional(),
        blocked_apps: z
          .array(z.string())
          .meta({
            description:
              'blocked apps (always blocking, ignoring action), the key of Get Application List',
          })
          .exactOptional(),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        dst_allow_wxtags: z
          .array(z.string())
          .meta({ description: 'tag list to indicate these tags are allowed access' })
          .exactOptional(),
        dst_deny_wxtags: z
          .array(z.string())
          .meta({ description: 'tag list to indicate these tags are blocked access' })
          .exactOptional(),
        enabled: z.boolean().default(true).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        order: z
          .number()
          .meta({
            description:
              'the order how rules would be looked up, > 0 and bigger order got matched first, -1 means LAST, uniqueness not checked',
          }),
        org_id: z.uuid().exactOptional(),
        src_wxtags: z
          .array(z.string())
          .meta({ description: 'tag list to determine if this rule would match' }),
      }),
    )
    .output(WxlanRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdWxrulesWxrulesId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxrules_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxtags: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(WxlanTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdWxtags: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        last_ips: z.array(z.string()).exactOptional(),
        mac: z.string().nullable().exactOptional(),
        match: z
          .enum([
            'ap_id',
            'app',
            'asset_mac',
            'client_mac',
            'hostname',
            'ip_range_subnet',
            'port',
            'radius_attr',
            'radius_group',
            'radius_username',
            'wlan_id',
            'psk_name',
            'psk_rule',
          ])
          .nullable()
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name' }),
        op: z.enum(['in', 'not_in']).default('in').exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        resource_mac: z.string().nullable().exactOptional(),
        services: z.array(z.string()).exactOptional(),
        specs: z
          .array(
            z.object({
              port_range: z
                .string()
                .default('0')
                .meta({ description: 'matched dst port, "0" means any' })
                .exactOptional(),
              protocol: z
                .string()
                .default('any')
                .meta({
                  description:
                    'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
                })
                .exactOptional(),
              subnets: z
                .array(z.string())
                .default(['0.0.0.0/0'])
                .meta({ description: 'matched dst subnet' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        subnet: z.string().exactOptional(),
        type: z.enum(['match', 'client', 'resource', 'subnet', 'spec']),
        values: z
          .array(z.string())
          .meta({ description: 'list of values to match' })
          .exactOptional(),
      }),
    )
    .output(WxlanTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxtagsApps: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(
      z
        .array(z.object({ group: z.string(), key: z.string(), name: z.string() }))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxtagsWxtagId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(WxlanTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdWxtagsWxtagId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        last_ips: z.array(z.string()).exactOptional(),
        mac: z.string().nullable().exactOptional(),
        match: z
          .enum([
            'ap_id',
            'app',
            'asset_mac',
            'client_mac',
            'hostname',
            'ip_range_subnet',
            'port',
            'radius_attr',
            'radius_group',
            'radius_username',
            'wlan_id',
            'psk_name',
            'psk_rule',
          ])
          .nullable()
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name' }),
        op: z.enum(['in', 'not_in']).default('in').exactOptional(),
        org_id: z.uuid().meta({ readOnly: true }).exactOptional(),
        resource_mac: z.string().nullable().exactOptional(),
        services: z.array(z.string()).exactOptional(),
        specs: z
          .array(
            z.object({
              port_range: z
                .string()
                .default('0')
                .meta({ description: 'matched dst port, "0" means any' })
                .exactOptional(),
              protocol: z
                .string()
                .default('any')
                .meta({
                  description:
                    'tcp / udp / icmp / gre / any / ":protocol_number", `protocol_number` is between 1-254',
                })
                .exactOptional(),
              subnets: z
                .array(z.string())
                .default(['0.0.0.0/0'])
                .meta({ description: 'matched dst subnet' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        subnet: z.string().exactOptional(),
        type: z.enum(['match', 'client', 'resource', 'subnet', 'spec']),
        values: z
          .array(z.string())
          .meta({ description: 'list of values to match' })
          .exactOptional(),
      }),
    )
    .output(WxlanTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdWxtagsWxtagId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxtagsWxtagIdClients: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtag_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(
      z
        .array(z.object({ mac: z.string(), since: z.number() }))
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxtunnels: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(WxlanTunnelSchema).min(0))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdWxtunnels: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        dmvpn: z
          .object({
            enabled: z
              .boolean()
              .default(false)
              .meta({ description: 'whether DMVPN is enabled' })
              .exactOptional(),
            holding_time: z
              .int()
              .meta({
                description:
                  'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
              })
              .exactOptional(),
            host_routes: z
              .array(z.string())
              .meta({
                description:
                  'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
              })
              .exactOptional(),
          })
          .meta({ description: 'Dynamic Multipoint VPN configurations' })
          .exactOptional(),
        for_mgmt: z
          .boolean()
          .default(false)
          .meta({
            description:
              'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
          })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        hello_interval: z
          .int()
          .min(1)
          .max(300)
          .default(60)
          .meta({
            description:
              'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
          })
          .exactOptional(),
        hello_retries: z.int().min(2).max(30).default(7).exactOptional(),
        hostname: z
          .string()
          .meta({
            description:
              'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        ipsec: z
          .object({
            enabled: z
              .boolean()
              .default(false)
              .meta({ description: 'whether ipsec is enabled, requires DMVPN be enabled' })
              .exactOptional(),
            psk: z.string().meta({ description: 'ipsec pre-shared key' }),
          })
          .meta({ description: 'IPSec-related configurations; requires DMVPN be enabled' })
          .exactOptional(),
        is_static: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        mtu: z
          .int()
          .min(0)
          .max(1500)
          .default(0)
          .meta({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the tunnel' }),
        org_id: z.uuid().exactOptional(),
        peers: z
          .array(z.string())
          .meta({ description: 'list of remote peers’ IP or hostname' })
          .exactOptional(),
        router_id: z
          .string()
          .meta({
            description:
              'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
          })
          .exactOptional(),
        secret: z.string().meta({ description: 'secret, ‘’ if no auth is used' }).exactOptional(),
        sessions: z
          .array(
            z.object({
              ap_as_session_id: z
                .string()
                .meta({
                  description:
                    'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
                })
                .exactOptional(),
              comment: z
                .string()
                .meta({ description: 'optional, user-specified string for display purpose' })
                .exactOptional(),
              enable_cookie: z.boolean().exactOptional(),
              ethertype: z.enum(['ethernet', 'vlan']).exactOptional(),
              local_session_id: z
                .int()
                .min(1)
                .max(4294967295)
                .meta({ description: '1-4294967295' })
                .exactOptional(),
              'pseudo_802.1ad_enabled': z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
                })
                .exactOptional(),
              remote_id: z
                .string()
                .meta({
                  description: 'remote-id of the session, has to be unique in the same tunnel',
                })
                .exactOptional(),
              remote_session_id: z
                .int()
                .min(1)
                .max(4294967295)
                .meta({ description: '1-4294967295' })
                .exactOptional(),
              use_ap_as_session_ids: z
                .boolean()
                .default(false)
                .meta({
                  description: 'whether to use AP (last 4 bytes of MAC currently) as session ids',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
          })
          .exactOptional(),
        udp_port: z.int().meta({ description: 'udp port if `use_udp`==`true`' }).exactOptional(),
        use_udp: z
          .boolean()
          .default(false)
          .meta({
            description: 'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
          })
          .exactOptional(),
      }),
    )
    .output(WxlanTunnelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdWxtunnelsWxtunnelId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(WxlanTunnelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdWxtunnelsWxtunnelId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        dmvpn: z
          .object({
            enabled: z
              .boolean()
              .default(false)
              .meta({ description: 'whether DMVPN is enabled' })
              .exactOptional(),
            holding_time: z
              .int()
              .meta({
                description:
                  'optional; the holding time for NHRP ‘registration requests’ and ‘resolution replies’ sent from the Mist AP (in seconds); default 600',
              })
              .exactOptional(),
            host_routes: z
              .array(z.string())
              .meta({
                description:
                  'optional; list of IPv4 DMVPN peer host ip-addresses to which traffic is forwarded',
              })
              .exactOptional(),
          })
          .meta({ description: 'Dynamic Multipoint VPN configurations' })
          .exactOptional(),
        for_mgmt: z
          .boolean()
          .default(false)
          .meta({
            description:
              'determined during creation time and cannot be toggled. A management tunnel cannot be used by wxlan rule or by wlan',
          })
          .exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        hello_interval: z
          .int()
          .min(1)
          .max(300)
          .default(60)
          .meta({
            description:
              'in seconds, used as heartbeat to detect if a tunnel is alive. AP will try another peer after missing N hellos specified by hello_retries.',
          })
          .exactOptional(),
        hello_retries: z.int().min(2).max(30).default(7).exactOptional(),
        hostname: z
          .string()
          .meta({
            description:
              'optional, overwrite the hostname in SCCRQ control message, default is “” or null, %H and %M can be used, which will be replace with corresponding values:\n* %H: name of the ap if provided (and will be stripped so it can be used for hostname) and fallbacks to MAC\n* %M: MAC (e.g. 5c5b350e0060)',
          })
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        ipsec: z
          .object({
            enabled: z
              .boolean()
              .default(false)
              .meta({ description: 'whether ipsec is enabled, requires DMVPN be enabled' })
              .exactOptional(),
            psk: z.string().meta({ description: 'ipsec pre-shared key' }),
          })
          .meta({ description: 'IPSec-related configurations; requires DMVPN be enabled' })
          .exactOptional(),
        is_static: z
          .boolean()
          .default(false)
          .meta({
            description:
              'whether it’s static/unmanaged (i.e. no control session). As the session configurations are not compatible, cannot be toggled.',
          })
          .exactOptional(),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        mtu: z
          .int()
          .min(0)
          .max(1500)
          .default(0)
          .meta({ description: '0 to enable PMTU, 552-1500 to start PMTU with a lower MTU' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the tunnel' }),
        org_id: z.uuid().exactOptional(),
        peers: z
          .array(z.string())
          .meta({ description: 'list of remote peers’ IP or hostname' })
          .exactOptional(),
        router_id: z
          .string()
          .meta({
            description:
              'optional, overwrite the router-id in SCCRQ control message, default is “0” or null, can also be an IPv4 address',
          })
          .exactOptional(),
        secret: z.string().meta({ description: 'secret, ‘’ if no auth is used' }).exactOptional(),
        sessions: z
          .array(
            z.object({
              ap_as_session_id: z
                .string()
                .meta({
                  description:
                    'if `use_ap_as_session_ids`==`true`, only apmac is supported right now. This is the name WLAN should use for wxtunnel_remote_id',
                })
                .exactOptional(),
              comment: z
                .string()
                .meta({ description: 'optional, user-specified string for display purpose' })
                .exactOptional(),
              enable_cookie: z.boolean().exactOptional(),
              ethertype: z.enum(['ethernet', 'vlan']).exactOptional(),
              local_session_id: z
                .int()
                .min(1)
                .max(4294967295)
                .meta({ description: '1-4294967295' })
                .exactOptional(),
              'pseudo_802.1ad_enabled': z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'optional. Enables the pseudo 802.1ad QinQ mode where the AP device drops the outer vlan tag (QinQ). This mode is useful when tunneling Mist AP’s to some aggregation routers.',
                })
                .exactOptional(),
              remote_id: z
                .string()
                .meta({
                  description: 'remote-id of the session, has to be unique in the same tunnel',
                })
                .exactOptional(),
              remote_session_id: z
                .int()
                .min(1)
                .max(4294967295)
                .meta({ description: '1-4294967295' })
                .exactOptional(),
              use_ap_as_session_ids: z
                .boolean()
                .default(false)
                .meta({
                  description: 'whether to use AP (last 4 bytes of MAC currently) as session ids',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'sessions to be established with the tunnel. Has to be >= 1 in order for this tunnel to be useful. For management tunnel, it can only have 1',
          })
          .exactOptional(),
        udp_port: z.int().meta({ description: 'udp port if `use_udp`==`true`' }).exactOptional(),
        use_udp: z
          .boolean()
          .default(false)
          .meta({
            description: 'whether to use UDP instead of IP (proto=115, which is default of L2TPv3)',
          })
          .exactOptional(),
      }),
    )
    .output(WxlanTunnelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdWxtunnelsWxtunnelId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        wxtunnel_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdZones: t.procedure
    .input(
      z.object({ site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }) }),
    )
    .output(z.array(ZoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SitesSiteIdZones: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        map_id: z.uuid().meta({ description: 'map where this zone is defined' }),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name of the zone' }),
        org_id: z.uuid().exactOptional(),
        vertices: z
          .array(
            z.object({
              x: z.number().meta({ description: 'x in pixel' }),
              y: z.number().meta({ description: 'y in pixel' }),
            }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'vertices used to define an area. It’s assumed that the last point connects to the first point and forms an closed area',
          }),
      }),
    )
    .output(ZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdZonesZoneId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(ZoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SitesSiteIdZonesZoneId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        created_time: z.number().meta({ readOnly: true }).exactOptional(),
        for_site: z.boolean().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        map_id: z.uuid().meta({ description: 'map where this zone is defined' }),
        modified_time: z.number().meta({ readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The name of the zone' }),
        org_id: z.uuid().exactOptional(),
        vertices: z
          .array(
            z.object({
              x: z.number().meta({ description: 'x in pixel' }),
              y: z.number().meta({ description: 'y in pixel' }),
            }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'vertices used to define an area. It’s assumed that the last point connects to the first point and forms an closed area',
          }),
      }),
    )
    .output(ZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SitesSiteIdZonesZoneId: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdZoneTypeCount: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_type: z.enum(['zones', 'rssizones']),
        distinct: z
          .enum(['user_type', 'user', 'scope_id', 'scope'])
          .default('scope_id')
          .exactOptional(),
        user_type: z.enum(['client', 'sdkclient', 'asset']).default('client').exactOptional(),
        user: z.string().exactOptional(),
        scope_id: z.string().exactOptional(),
        scope: z.enum(['site', 'map', 'zone', 'rssizone']).default('site').exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.int(),
        results: z
          .array(z.object({ count: z.int(), scope_id: z.uuid() }))
          .refine((val) => new Set(val).size === val.length),
        start: z.int(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SitesSiteIdZoneTypeVisitsSearch: t.procedure
    .input(
      z.object({
        site_id: z.uuid().meta({ examples: ['000000ab-00ab-00ab-00ab-0000000000ab'] }),
        zone_type: z.enum(['zones', 'rssizones']),
        user_type: z.enum(['client', 'sdkclient', 'asset']).default('client').exactOptional(),
        user: z.string().exactOptional(),
        scope_id: z.string().exactOptional(),
        scope: z.enum(['site', 'map', 'zone', 'rssizone']).default('site').exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        start: z.int().min(0).default(0).exactOptional(),
        end: z.int().min(0).default(0).exactOptional(),
        duration: z
          .string()
          .default('1d')
          .meta({ examples: ['10m'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z.number(),
        limit: z.int(),
        next: z.string(),
        results: z
          .array(
            z.object({
              enter: z.int(),
              scope: z.string(),
              timestamp: z.number(),
              user: z.string(),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        start: z.number(),
        total: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UtilsTestTelstra: t.procedure
    .input(
      z.object({
        telstra_client_id: z.string().meta({ description: 'Telstra client id' }),
        telstra_client_secret: z.string().meta({ description: 'Telstra client secret' }),
        to: z
          .string()
          .meta({ description: 'Phone number of the recipient of SMS with country code' }),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UtilsTestTwilio: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({ description: 'One of the numbers you have in your Twilio account' }),
        to: z.string().meta({ description: 'Phone number of the recipient of SMS' }),
        twilio_auth_token: z
          .string()
          .meta({ description: 'Auth Token associated with twilio account' }),
        twilio_sid: z.string().meta({ description: 'Twilio Account SID' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
