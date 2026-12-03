import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
  getOrg: t.procedure.output(Schema.toStandardSchemaV1(OrganizationSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrg: t.procedure
    .input(Schema.toStandardSchemaV1(OrgOptionsSchema))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgAgents: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AgentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AgentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.check(Schema.isUUID()),
          site_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgAgentsAgentIdUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgAssets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgAssetsBulkClearTags: t.procedure
    .input(Schema.toStandardSchemaV1(SearchSchema))
    .output(Schema.toStandardSchemaV1(Schema.suspend(() => StatusMessageResponse)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgAssetsBulkTags: t.procedure
    .input(Schema.toStandardSchemaV1(AssetTagsWithSearchSchema))
    .output(Schema.toStandardSchemaV1(Schema.suspend(() => StatusMessageResponse)))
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
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgAssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgAssetsAssetIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.String.check(Schema.isUUID()),
          comments: Schema.String.annotate({ jsonSchemaExamples: ['Sales Laptop'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgAssetsAssetIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.String.check(Schema.isUUID()),
          tags: Schema.String.annotate({ jsonSchemaExamples: ['ThisTag=Value -OldTag'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgKey: t.procedure.output(Schema.toStandardSchemaV1(APIKeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteOrgKey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgKeyRotate: t.procedure.output(Schema.toStandardSchemaV1(APIKeySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgServices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ServiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgServicesSubnetStatsCsv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mask: Schema.optionalKey(Schema.String) })))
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgSites: t.procedure.output(Schema.toStandardSchemaV1(Schema.Array(SiteSchema))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putOrgSites: t.procedure
    .input(Schema.toStandardSchemaV1(SiteOptionsSchema))
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgSitesSiteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgSitesSiteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgSitesSiteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['County Office'] }),
          ),
          excludes: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['192.168.10.1'] }),
          ),
          name: Schema.String.annotate({ jsonSchemaExamples: ['New Site'] }),
          scope: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['192.168.10.0/24'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgSitesSiteIdImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgSitesSiteIdImportNessus: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgSitesSiteIdScan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String.check(Schema.isUUID()),
          agent: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
            }),
          ),
          excludes: Schema.optionalKey(Schema.String),
          'host-ping': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['false'] }),
          ),
          'max-attempts': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
          'max-group-size': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['4096'] }),
          ),
          'max-host-rate': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['100'] }),
          ),
          'max-sockets': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['500'] }),
          ),
          'max-ttl': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['255'] })),
          nameservers: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['8.8.8.8'] }),
          ),
          passes: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
          probes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional probe list, otherwise all probes are used',
              jsonSchemaExamples: [
                'arp,bacnet,connect,dns,echo,ike,ipmi,mdns,memcache,mssql,natpmp,netbios,pca,rdns,rpcbind,sip,snmp,ssdp,syn,ubnt,wlan-list,wsd',
              ],
            }),
          ),
          rate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10000'] })),
          'scan-description': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Scan of Wireless'] }),
          ),
          'scan-frequency': Schema.optionalKey(
            Schema.Literals(['once', 'hourly', 'daily', 'weekly', 'monthly', 'continuous']),
          ),
          'scan-grace-period': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['4'] }),
          ),
          'scan-name': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My Scan'] }),
          ),
          'scan-start': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          'scan-tags': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['owner=IT location=Texas'] }),
          ),
          screenshots: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
          'subnet-ping': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          'subnet-ping-net-size': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['256'] }),
          ),
          'subnet-ping-sample-rate': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3'] }),
          ),
          targets: Schema.String.annotate({ jsonSchemaExamples: ['defaults'] }),
          'tcp-excludes': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['9500'] }),
          ),
          'tcp-ports': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1-1000,5000-6000'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TaskSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_id: Schema.String.check(Schema.isUUID()),
          agent_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1576300370] }),
          ),
          created_by: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ jsonSchemaExamples: ['user@example.com'] }),
          ),
          created_by_user_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
            }),
          ),
          cruncher_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Scan the headquarters hourly'] }),
          ),
          error: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['agent unavailable'] }),
          ),
          hidden: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
          }),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Hourly Scan'] })),
          organization_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
            }),
          ),
          params: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          parent_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
            }),
          ),
          recur: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          recur_frequency: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['hour'] }),
          ),
          recur_last: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1576300370] }),
          ),
          recur_last_task_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
            }),
          ),
          recur_next: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1576300370] }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1576300370] }),
          ),
          stats: Schema.optionalKey(Schema.Unknown),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['processed'] })),
          template_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
            }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['scan'] })),
          updated_at: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1576300370] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgTasksTaskIdChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgTasksTaskIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgTasksTaskIdHide: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgTasksTaskIdLog: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgTasksTaskIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgWireless: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(WirelessSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgWirelessWirelessId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ wireless_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WirelessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgWirelessWirelessId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ wireless_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
