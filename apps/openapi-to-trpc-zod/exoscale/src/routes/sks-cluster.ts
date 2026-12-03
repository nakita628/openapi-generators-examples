import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AntiAffinityGroupRefSchema,
  DeployTargetRefSchema,
  InstanceTypeRefSchema,
  KubeletImageGcSchema,
  NetworkingSchema,
  NvidiaMigProfilesSchema,
  OperationSchema,
  PrivateNetworkRefSchema,
  SecurityGroupRefSchema,
  SksAuditCreateSchema,
  SksAuditUpdateSchema,
  SksClusterLabelsSchema,
  SksClusterSchema,
  SksNodepoolLabelsSchema,
  SksNodepoolSchema,
  SksNodepoolTaintsSchema,
  SksOidcSchema,
} from '../components'

const t = initTRPC.create()

export const sksClusterRouter = t.router({
  getSksClusterIdNodepoolSksNodepoolId: t.procedure
    .input(z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() }))
    .output(SksNodepoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdNodepoolSksNodepoolId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'sks-nodepool-id': z.uuid(),
        'anti-affinity-groups': z
          .array(AntiAffinityGroupRefSchema)
          .max(8)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Anti-affinity Groups' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Nodepool description' })
          .exactOptional(),
        'public-ip-assignment': z
          .enum(['inet4', 'dual'])
          .meta({
            description:
              'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
          })
          .exactOptional(),
        labels: SksNodepoolLabelsSchema.meta({ description: 'Nodepool labels' }).exactOptional(),
        taints: SksNodepoolTaintsSchema.meta({ description: 'Nodepool taints' }).exactOptional(),
        'security-groups': z
          .array(SecurityGroupRefSchema)
          .max(16)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Security Groups' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Nodepool name, lowercase only' })
          .exactOptional(),
        'instance-type': InstanceTypeRefSchema.meta({
          description: 'Nodepool instances type',
        }).exactOptional(),
        'private-networks': z
          .array(PrivateNetworkRefSchema)
          .max(16)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Private Networks' })
          .exactOptional(),
        'kubelet-image-gc': KubeletImageGcSchema.meta({
          description: 'Kubelet image GC options',
        }).exactOptional(),
        'instance-prefix': z
          .string()
          .min(1)
          .max(30)
          .meta({
            description:
              'Prefix to apply to managed instances names (default: pool), lowercase only',
          })
          .exactOptional(),
        'deploy-target': DeployTargetRefSchema.nullable()
          .meta({ description: 'Nodepool Deploy Target' })
          .exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(20n).max(51200n))
          .meta({ description: 'Nodepool instances disk size in GiB' })
          .exactOptional(),
        'nvidia-mig-profiles': NvidiaMigProfilesSchema.nullable()
          .meta({ description: 'Nvidia MIG Profiles' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSksClusterIdNodepoolSksNodepoolId: t.procedure
    .input(z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSksClusterIdAuthorityAuthorityCert: t.procedure
    .input(
      z.object({ id: z.uuid(), authority: z.enum(['control-plane', 'aggregation', 'kubelet']) }),
    )
    .output(z.object({ cacert: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdNodepoolSksNodepoolIdScale: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'sks-nodepool-id': z.uuid(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'Number of instances' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdUpgradeServiceLevel: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdRotateCsiCredentials: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdNodepoolSksNodepoolIdEvict: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'sks-nodepool-id': z.uuid(),
        instances: z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSksCluster: t.procedure
    .output(z.object({ 'sks-clusters': z.array(SksClusterSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSksCluster: t.procedure
    .input(
      z.object({
        description: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'Cluster description' })
          .exactOptional(),
        labels: SksClusterLabelsSchema.meta({ description: 'Cluster Labels' }).exactOptional(),
        cni: z.enum(['calico', 'cilium']).meta({ description: 'Cluster CNI' }).exactOptional(),
        'auto-upgrade': z
          .boolean()
          .meta({
            description:
              'Enable auto upgrade of the control plane to the latest patch version available',
          })
          .exactOptional(),
        networking: NetworkingSchema.meta({
          description: 'Cluster networking configuration',
        }).exactOptional(),
        oidc: SksOidcSchema.meta({ description: 'Cluster OpenID configmap' }).exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Cluster name' }),
        'create-default-security-group': z
          .boolean()
          .nullable()
          .meta({
            description: 'Creates an ad-hoc security group based on the choice of the selected CNI',
          })
          .exactOptional(),
        'enable-kube-proxy': z
          .boolean()
          .meta({
            description:
              'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
          })
          .exactOptional(),
        level: z.enum(['starter', 'pro']).meta({ description: 'Cluster service level' }),
        'feature-gates': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'A list of Kubernetes-only Alpha features to enable for API server component',
          })
          .exactOptional(),
        addons: z
          .array(
            z.enum([
              'exoscale-cloud-controller',
              'exoscale-container-storage-interface',
              'metrics-server',
              'karpenter',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Cluster addons' })
          .exactOptional(),
        audit: SksAuditCreateSchema.meta({
          description: 'Kubernetes Audit Log Configuration',
        }).exactOptional(),
        version: z.string().meta({ description: 'Control plane Kubernetes version' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSksClusterId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SksClusterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        description: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'Cluster description' })
          .exactOptional(),
        labels: SksClusterLabelsSchema.meta({ description: 'Cluster labels' }).exactOptional(),
        'auto-upgrade': z
          .boolean()
          .meta({
            description:
              'Enable auto upgrade of the control plane to the latest patch version available',
          })
          .exactOptional(),
        oidc: SksOidcSchema.nullable()
          .meta({ description: 'Cluster OpenID configmap' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Cluster name' }).exactOptional(),
        'enable-operators-ca': z
          .boolean()
          .meta({
            description:
              'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
          })
          .exactOptional(),
        'feature-gates': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({
            description:
              'A list of Kubernetes-only Alpha features to enable for API server component',
          })
          .exactOptional(),
        addons: z
          .array(
            z.enum([
              'exoscale-cloud-controller',
              'exoscale-container-storage-interface',
              'metrics-server',
              'karpenter',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Cluster addons' })
          .exactOptional(),
        audit: SksAuditUpdateSchema.meta({
          description: 'Kubernetes Audit Log Configuration',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSksClusterId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSksClusterIdInspection: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.record(z.string(), z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdRotateCcmCredentials: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdGenerateKarpenterNodepool: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ nodepool: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdGenerateKarpenterExoscaleNodeclass: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ 'exoscale-nodeclass': z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSksClusterIdNodepool: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'anti-affinity-groups': z
          .array(AntiAffinityGroupRefSchema)
          .max(8)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Anti-affinity Groups' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Nodepool description' })
          .exactOptional(),
        'public-ip-assignment': z
          .enum(['inet4', 'dual'])
          .meta({
            description:
              'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
          })
          .exactOptional(),
        labels: SksNodepoolLabelsSchema.meta({ description: 'Nodepool labels' }).exactOptional(),
        taints: SksNodepoolTaintsSchema.meta({ description: 'Nodepool taints' }).exactOptional(),
        'security-groups': z
          .array(SecurityGroupRefSchema)
          .max(16)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Security Groups' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Nodepool name, lowercase only' }),
        'instance-type': InstanceTypeRefSchema.meta({ description: 'Nodepool instances type' }),
        'private-networks': z
          .array(PrivateNetworkRefSchema)
          .max(16)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Private Networks' })
          .exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Number of instances' }),
        'kubelet-image-gc': KubeletImageGcSchema.meta({
          description: 'Kubelet image GC options',
        }).exactOptional(),
        'instance-prefix': z
          .string()
          .min(1)
          .max(30)
          .meta({
            description: 'Prefix to apply to instances names (default: pool), lowercase only',
          })
          .exactOptional(),
        'deploy-target': DeployTargetRefSchema.meta({
          description: 'Nodepool Deploy Target',
        }).exactOptional(),
        addons: z
          .array(z.literal('storage-lvm'))
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool addons' })
          .exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(20n).max(51200n))
          .meta({ description: 'Nodepool instances disk size in GiB' }),
        'nvidia-mig-profiles': NvidiaMigProfilesSchema.meta({
          description: 'Nvidia MIG Profiles',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdRotateKarpenterCredentials: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdRotateOperatorsCa: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdUpgrade: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        version: z.string().meta({ description: 'Control plane Kubernetes version' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
