import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesClustersId: t.procedure
    .input(
      z.object({
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(ClusterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDatastores: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDatastoresId: t.procedure
    .input(
      z.object({
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(DatastoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDistributedVirtualPortgroups: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDistributedVirtualPortgroupsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(DistributedVirtualPortgroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDistributedVirtualSwitches: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDistributedVirtualSwitchesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(DistributedVirtualSwitchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFirewallRules: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFirewallRulesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(BaseFirewallRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFirewalls: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFirewallsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(BaseFirewallRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFlows: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFlowsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(FlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFolders: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFoldersId: t.procedure
    .input(
      z.object({
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesHosts: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesHostsId: t.procedure
    .input(
      z.object({
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(HostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesIpSets: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesIpSetsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(BaseIPSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesLayer2Networks: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesLayer2NetworksId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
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
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(EntityNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesNsxManagers: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesNsxManagersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(BaseNSXManagerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesProblems: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesProblemsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(ProblemEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesSecurityGroups: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesSecurityGroupsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(BaseSecurityGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesSecurityTags: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesSecurityTagsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(SecurityTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesServiceGroups: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesServiceGroupsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(BaseServiceGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesServices: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesServicesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(BaseServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVcDatacenters: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVcDatacentersId: t.procedure
    .input(
      z.object({
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(VCDatacenterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVcenterManagers: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVcenterManagersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(VCenterManagerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVmknics: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVmknicsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(VmknicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVms: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVmsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(BaseVirtualMachineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVnics: t.procedure
    .input(
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVnicsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(BaseVnicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
