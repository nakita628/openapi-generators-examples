import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  APIKeySchema,
  AgentSchema,
  AssetSchema,
  AssetTagsWithSearchSchema,
  OrgOptionsSchema,
  OrganizationSchema,
  SearchSchema,
  ServiceSchema,
  SiteOptionsSchema,
  SiteSchema,
  TaskSchema,
  WirelessSchema,
} from '../components'

const t = initTRPC.create()

export const orgRouter = t.router({
  getOrg: t.procedure.output(OrganizationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrg: t.procedure
    .input(OrgOptionsSchema)
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgAgents: t.procedure.output(z.array(AgentSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgAgentsAgentId: t.procedure
    .input(z.object({ agent_id: z.uuid() }))
    .output(AgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgAgentsAgentId: t.procedure.input(z.object({ agent_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgAgentsAgentId: t.procedure
    .input(
      z.object({
        agent_id: z.uuid(),
        site_id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
      }),
    )
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgAgentsAgentIdUpdate: t.procedure.input(z.object({ agent_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgAssets: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgAssetsBulkClearTags: t.procedure
    .input(SearchSchema)
    .output(z.lazy(() => StatusMessageResponse))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgAssetsBulkTags: t.procedure
    .input(AssetTagsWithSearchSchema)
    .output(z.lazy(() => StatusMessageResponse))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgAssetsTopHwCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgAssetsTopOsCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgAssetsTopTagsCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgAssetsTopTypesCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgAssetsAssetId: t.procedure
    .input(z.object({ asset_id: z.uuid() }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgAssetsAssetId: t.procedure.input(z.object({ asset_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgAssetsAssetIdComments: t.procedure
    .input(
      z.object({ asset_id: z.uuid(), comments: z.string().meta({ examples: ['Sales Laptop'] }) }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgAssetsAssetIdTags: t.procedure
    .input(
      z.object({
        asset_id: z.uuid(),
        tags: z.string().meta({ examples: ['ThisTag=Value -OldTag'] }),
      }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgKey: t.procedure.output(APIKeySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteOrgKey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgKeyRotate: t.procedure.output(APIKeySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgServices: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgServicesSubnetStatsCsv: t.procedure
    .input(z.object({ mask: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgServicesTopProductsCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgServicesTopProtocolsCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgServicesTopTcpCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgServicesTopUdpCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgServicesServiceId: t.procedure
    .input(z.object({ service_id: z.uuid() }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgServicesServiceId: t.procedure.input(z.object({ service_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgSites: t.procedure.output(z.array(SiteSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putOrgSites: t.procedure
    .input(SiteOptionsSchema)
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgSitesSiteId: t.procedure
    .input(z.object({ site_id: z.uuid() }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgSitesSiteId: t.procedure.input(z.object({ site_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgSitesSiteId: t.procedure
    .input(
      z.object({
        site_id: z.uuid(),
        description: z
          .string()
          .meta({ examples: ['County Office'] })
          .exactOptional(),
        excludes: z
          .string()
          .meta({ examples: ['192.168.10.1'] })
          .exactOptional(),
        name: z.string().meta({ examples: ['New Site'] }),
        scope: z
          .string()
          .meta({ examples: ['192.168.10.0/24'] })
          .exactOptional(),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgSitesSiteIdImport: t.procedure
    .input(z.object({ site_id: z.uuid() }))
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgSitesSiteIdImportNessus: t.procedure
    .input(z.object({ site_id: z.uuid() }))
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgSitesSiteIdScan: t.procedure
    .input(
      z.object({
        site_id: z.uuid(),
        agent: z
          .uuid()
          .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
          .exactOptional(),
        excludes: z.string().exactOptional(),
        'host-ping': z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
        'max-attempts': z
          .string()
          .meta({ examples: ['3'] })
          .exactOptional(),
        'max-group-size': z
          .string()
          .meta({ examples: ['4096'] })
          .exactOptional(),
        'max-host-rate': z
          .string()
          .meta({ examples: ['100'] })
          .exactOptional(),
        'max-sockets': z
          .string()
          .meta({ examples: ['500'] })
          .exactOptional(),
        'max-ttl': z
          .string()
          .meta({ examples: ['255'] })
          .exactOptional(),
        nameservers: z
          .string()
          .meta({ examples: ['8.8.8.8'] })
          .exactOptional(),
        passes: z
          .string()
          .meta({ examples: ['3'] })
          .exactOptional(),
        probes: z
          .string()
          .meta({
            description: 'Optional probe list, otherwise all probes are used',
            examples: [
              'arp,bacnet,connect,dns,echo,ike,ipmi,mdns,memcache,mssql,natpmp,netbios,pca,rdns,rpcbind,sip,snmp,ssdp,syn,ubnt,wlan-list,wsd',
            ],
          })
          .exactOptional(),
        rate: z
          .string()
          .meta({ examples: ['10000'] })
          .exactOptional(),
        'scan-description': z
          .string()
          .meta({ examples: ['Scan of Wireless'] })
          .exactOptional(),
        'scan-frequency': z
          .enum(['once', 'hourly', 'daily', 'weekly', 'monthly', 'continuous'])
          .exactOptional(),
        'scan-grace-period': z
          .string()
          .meta({ examples: ['4'] })
          .exactOptional(),
        'scan-name': z
          .string()
          .meta({ examples: ['My Scan'] })
          .exactOptional(),
        'scan-start': z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        'scan-tags': z
          .string()
          .meta({ examples: ['owner=IT location=Texas'] })
          .exactOptional(),
        screenshots: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        'subnet-ping': z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        'subnet-ping-net-size': z
          .string()
          .meta({ examples: ['256'] })
          .exactOptional(),
        'subnet-ping-sample-rate': z
          .string()
          .meta({ examples: ['3'] })
          .exactOptional(),
        targets: z.string().meta({ examples: ['defaults'] }),
        'tcp-excludes': z
          .string()
          .meta({ examples: ['9500'] })
          .exactOptional(),
        'tcp-ports': z
          .string()
          .meta({ examples: ['1-1000,5000-6000'] })
          .exactOptional(),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgTasks: t.procedure
    .input(z.object({ status: z.string().exactOptional(), search: z.string().exactOptional() }))
    .output(z.array(TaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgTasksTaskId: t.procedure
    .input(z.object({ task_id: z.uuid() }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgTasksTaskId: t.procedure
    .input(
      z.object({
        task_id: z.uuid(),
        agent_id: z
          .uuid()
          .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
          .exactOptional(),
        client_id: z
          .uuid()
          .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
          .exactOptional(),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1576300370] })
          .exactOptional(),
        created_by: z
          .email()
          .meta({ examples: ['user@example.com'] })
          .exactOptional(),
        created_by_user_id: z
          .uuid()
          .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
          .exactOptional(),
        cruncher_id: z
          .uuid()
          .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['Scan the headquarters hourly'] })
          .exactOptional(),
        error: z
          .string()
          .meta({ examples: ['agent unavailable'] })
          .exactOptional(),
        hidden: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
        name: z
          .string()
          .meta({ examples: ['Hourly Scan'] })
          .exactOptional(),
        organization_id: z
          .uuid()
          .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
          .exactOptional(),
        params: z.record(z.string(), z.string()).exactOptional(),
        parent_id: z
          .uuid()
          .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
          .exactOptional(),
        recur: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        recur_frequency: z
          .string()
          .meta({ examples: ['hour'] })
          .exactOptional(),
        recur_last: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1576300370] })
          .exactOptional(),
        recur_last_task_id: z
          .uuid()
          .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
          .exactOptional(),
        recur_next: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1576300370] })
          .exactOptional(),
        site_id: z
          .uuid()
          .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
          .exactOptional(),
        start_time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1576300370] })
          .exactOptional(),
        stats: z.any().exactOptional(),
        status: z
          .string()
          .meta({ examples: ['processed'] })
          .exactOptional(),
        template_id: z
          .uuid()
          .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['scan'] })
          .exactOptional(),
        updated_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1576300370] })
          .exactOptional(),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgTasksTaskIdChanges: t.procedure.input(z.object({ task_id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgTasksTaskIdData: t.procedure.input(z.object({ task_id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrgTasksTaskIdHide: t.procedure.input(z.object({ task_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgTasksTaskIdLog: t.procedure.input(z.object({ task_id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrgTasksTaskIdStop: t.procedure.input(z.object({ task_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgWireless: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(WirelessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgWirelessWirelessId: t.procedure
    .input(z.object({ wireless_id: z.uuid() }))
    .output(WirelessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgWirelessWirelessId: t.procedure
    .input(z.object({ wireless_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
