import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BaseFirewallRuleSchema,
  BaseIPSetSchema,
  BaseL2NetworkSchema,
  BaseNSXManagerSchema,
  BaseSecurityGroupSchema,
  BaseServiceGroupSchema,
  BaseServiceSchema,
  BaseVirtualMachineSchema,
  BaseVnicSchema,
  ClusterSchema,
  DatastoreSchema,
  DistributedVirtualPortgroupSchema,
  DistributedVirtualSwitchSchema,
  EntityNameSchema,
  FlowSchema,
  FolderSchema,
  HostSchema,
  NamesRequestSchema,
  NamesResponseSchema,
  PagedListResponseWithTimeSchema,
  ProblemEventSchema,
  SecurityTagSchema,
  VCDatacenterSchema,
  VCenterManagerSchema,
  VmknicSchema,
} from '../components'

const t = initTRPC.create()

export const entitiesRouter = t.router({
  getEntitiesClusters: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesClustersId: t.procedure
    .input(
      v.object({
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        id: v.string(),
      }),
    )
    .output(ClusterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDatastores: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDatastoresId: t.procedure
    .input(
      v.object({
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        id: v.string(),
      }),
    )
    .output(DatastoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDistributedVirtualPortgroups: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDistributedVirtualPortgroupsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(DistributedVirtualPortgroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDistributedVirtualSwitches: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDistributedVirtualSwitchesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(DistributedVirtualSwitchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFirewallRules: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFirewallRulesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseFirewallRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFirewalls: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFirewallsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseFirewallRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFlows: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFlowsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(FlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFolders: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFoldersId: t.procedure
    .input(
      v.object({
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        id: v.string(),
      }),
    )
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesHosts: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesHostsId: t.procedure
    .input(
      v.object({
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        id: v.string(),
      }),
    )
    .output(HostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesIpSets: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesIpSetsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseIPSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesLayer2Networks: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesLayer2NetworksId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseL2NetworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntitiesNames: t.procedure
    .input(NamesRequestSchema)
    .output(NamesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesNamesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(EntityNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesNsxManagers: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesNsxManagersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseNSXManagerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesProblems: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesProblemsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(ProblemEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesSecurityGroups: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesSecurityGroupsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseSecurityGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesSecurityTags: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesSecurityTagsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(SecurityTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesServiceGroups: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesServiceGroupsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseServiceGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesServices: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesServicesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVcDatacenters: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVcDatacentersId: t.procedure
    .input(
      v.object({
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        id: v.string(),
      }),
    )
    .output(VCDatacenterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVcenterManagers: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVcenterManagersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(VCenterManagerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVmknics: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVmknicsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(VmknicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVms: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVmsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseVirtualMachineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVnics: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVnicsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        time: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(BaseVnicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
