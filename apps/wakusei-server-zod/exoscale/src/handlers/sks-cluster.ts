import { os } from '@orpc/server'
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

export const getSksClusterIdNodepoolSksNodepoolId = os
  .route({
    method: 'GET',
    path: '/sks-cluster/{id}/nodepool/{sks-nodepool-id}',
    tags: ['nodepool'],
    summary: 'Retrieve SKS Nodepool details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() }))
  .output(SksNodepoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSksClusterIdNodepoolSksNodepoolId = os
  .route({
    method: 'PUT',
    path: '/sks-cluster/{id}/nodepool/{sks-nodepool-id}',
    tags: ['nodepool'],
    summary: 'Update an SKS Nodepool',
    successDescription: '200',
  })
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
      labels: SksNodepoolLabelsSchema.exactOptional(),
      taints: SksNodepoolTaintsSchema.exactOptional(),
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
      'instance-type': InstanceTypeRefSchema.exactOptional(),
      'private-networks': z
        .array(PrivateNetworkRefSchema)
        .max(16)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'Nodepool Private Networks' })
        .exactOptional(),
      'kubelet-image-gc': KubeletImageGcSchema.exactOptional(),
      'instance-prefix': z
        .string()
        .min(1)
        .max(30)
        .meta({
          description: 'Prefix to apply to managed instances names (default: pool), lowercase only',
        })
        .exactOptional(),
      'deploy-target': DeployTargetRefSchema.exactOptional(),
      'disk-size': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(20n).max(51200n))
        .meta({ description: 'Nodepool instances disk size in GiB' })
        .exactOptional(),
      'nvidia-mig-profiles': NvidiaMigProfilesSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSksClusterIdNodepoolSksNodepoolId = os
  .route({
    method: 'DELETE',
    path: '/sks-cluster/{id}/nodepool/{sks-nodepool-id}',
    tags: ['nodepool'],
    summary: 'Delete an SKS Nodepool',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSksClusterIdAuthorityAuthorityCert = os
  .route({
    method: 'GET',
    path: '/sks-cluster/{id}/authority/{authority}/cert',
    tags: ['cluster'],
    summary: 'Get the certificate for a SKS cluster authority',
    description:
      'This operation returns the certificate for the given SKS cluster authority encoded in base64.',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid(), authority: z.enum(['control-plane', 'aggregation', 'kubelet']) }))
  .output(z.object({ cacert: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSksClusterIdNodepoolSksNodepoolIdScale = os
  .route({
    method: 'PUT',
    path: '/sks-cluster/{id}/nodepool/{sks-nodepool-id}:scale',
    tags: ['nodepool'],
    summary: 'Scale a SKS Nodepool',
    successDescription: '200',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSksClusterIdUpgradeServiceLevel = os
  .route({
    method: 'PUT',
    path: '/sks-cluster/{id}/upgrade-service-level',
    tags: ['cluster'],
    summary: 'Upgrade a SKS cluster to pro',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSksClusterIdRotateCsiCredentials = os
  .route({
    method: 'PUT',
    path: '/sks-cluster/{id}/rotate-csi-credentials',
    tags: ['cluster'],
    summary: 'Rotate Exoscale CSI credentials',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSksClusterIdNodepoolSksNodepoolIdEvict = os
  .route({
    method: 'PUT',
    path: '/sks-cluster/{id}/nodepool/{sks-nodepool-id}:evict',
    tags: ['nodepool'],
    summary: 'Evict Nodepool members',
    description:
      'This operation evicts the specified Compute instances member from the Nodepool, shrinking it to `&lt;current nodepool size&gt; - &lt;# evicted members&gt;`.',
    successDescription: '200',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSksCluster = os
  .route({
    method: 'GET',
    path: '/sks-cluster',
    tags: ['cluster'],
    summary: 'List SKS clusters',
    successDescription: '200',
  })
  .output(z.object({ 'sks-clusters': z.array(SksClusterSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSksCluster = os
  .route({
    method: 'POST',
    path: '/sks-cluster',
    tags: ['cluster'],
    summary: 'Create an SKS cluster',
    successDescription: '200',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSksClusterId = os
  .route({
    method: 'GET',
    path: '/sks-cluster/{id}',
    tags: ['cluster'],
    summary: 'Retrieve SKS cluster details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(SksClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSksClusterId = os
  .route({
    method: 'PUT',
    path: '/sks-cluster/{id}',
    tags: ['cluster'],
    summary: 'Update an SKS cluster',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      description: z
        .string()
        .max(255)
        .nullable()
        .meta({ description: 'Cluster description' })
        .exactOptional(),
      labels: SksClusterLabelsSchema.exactOptional(),
      'auto-upgrade': z
        .boolean()
        .meta({
          description:
            'Enable auto upgrade of the control plane to the latest patch version available',
        })
        .exactOptional(),
      oidc: SksOidcSchema.exactOptional(),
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
      audit: SksAuditUpdateSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSksClusterId = os
  .route({
    method: 'DELETE',
    path: '/sks-cluster/{id}',
    tags: ['cluster'],
    summary: 'Delete an SKS cluster',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSksClusterIdInspection = os
  .route({
    method: 'GET',
    path: '/sks-cluster/{id}/inspection',
    tags: ['cluster'],
    summary: 'Get the latest inspection result',
    description:
      'Helps troubleshoot common problems when deploying a kubernetes cluster. Inspections run every couple of minutes.',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.record(z.string(), z.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSksClusterIdRotateCcmCredentials = os
  .route({
    method: 'PUT',
    path: '/sks-cluster/{id}/rotate-ccm-credentials',
    tags: ['cluster'],
    summary: 'Rotate Exoscale CCM credentials',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSksClusterIdGenerateKarpenterNodepool = os
  .route({
    method: 'PUT',
    path: '/sks-cluster/{id}/generate-karpenter-nodepool',
    tags: ['cluster'],
    summary: 'Generate a Karpenter NodePool manifest with minimal configuration for an SKS cluster',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ nodepool: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSksClusterIdGenerateKarpenterExoscaleNodeclass = os
  .route({
    method: 'PUT',
    path: '/sks-cluster/{id}/generate-karpenter-exoscale-nodeclass',
    tags: ['cluster'],
    summary:
      'Generate a Karpenter ExoscaleNodeClass manifest for an SKS cluster, including its default security group and feature flags if present',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ 'exoscale-nodeclass': z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSksClusterIdNodepool = os
  .route({
    method: 'POST',
    path: '/sks-cluster/{id}/nodepool',
    tags: ['nodepool'],
    summary: 'Create a new SKS Nodepool',
    successDescription: '200',
  })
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
      labels: SksNodepoolLabelsSchema.exactOptional(),
      taints: SksNodepoolTaintsSchema.exactOptional(),
      'security-groups': z
        .array(SecurityGroupRefSchema)
        .max(16)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'Nodepool Security Groups' })
        .exactOptional(),
      name: z.string().min(1).max(255).meta({ description: 'Nodepool name, lowercase only' }),
      'instance-type': InstanceTypeRefSchema,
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
      'kubelet-image-gc': KubeletImageGcSchema.exactOptional(),
      'instance-prefix': z
        .string()
        .min(1)
        .max(30)
        .meta({ description: 'Prefix to apply to instances names (default: pool), lowercase only' })
        .exactOptional(),
      'deploy-target': DeployTargetRefSchema.exactOptional(),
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
      'nvidia-mig-profiles': NvidiaMigProfilesSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSksClusterIdRotateKarpenterCredentials = os
  .route({
    method: 'PUT',
    path: '/sks-cluster/{id}/rotate-karpenter-credentials',
    tags: ['cluster'],
    summary: 'Rotate Exoscale Karpenter credentials',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSksClusterIdRotateOperatorsCa = os
  .route({
    method: 'PUT',
    path: '/sks-cluster/{id}/rotate-operators-ca',
    tags: ['cluster'],
    summary: 'Rotate operators certificate authority',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSksClusterIdUpgrade = os
  .route({
    method: 'PUT',
    path: '/sks-cluster/{id}/upgrade',
    tags: ['cluster'],
    summary: 'Upgrade an SKS cluster',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      version: z.string().meta({ description: 'Control plane Kubernetes version' }),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
