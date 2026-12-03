import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string.uuid'), 'sks-nodepool-id': type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'sks-nodepool-id': type('string.uuid'),
      'anti-affinity-groups?': type(type(AntiAffinityGroupRefSchema).array())
        .and(type('unknown[] <= 8'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Nodepool Anti-affinity Groups'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Nodepool description'),
      'public-ip-assignment?': type("'inet4' | 'dual'").describe(
        'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
      ),
      'labels?': SksNodepoolLabelsSchema,
      'taints?': SksNodepoolTaintsSchema,
      'security-groups?': type(type(SecurityGroupRefSchema).array())
        .and(type('unknown[] <= 16'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Nodepool Security Groups'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Nodepool name, lowercase only'),
      'instance-type?': InstanceTypeRefSchema,
      'private-networks?': type(type(PrivateNetworkRefSchema).array())
        .and(type('unknown[] <= 16'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Nodepool Private Networks'),
      'kubelet-image-gc?': KubeletImageGcSchema,
      'instance-prefix?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Prefix to apply to managed instances names (default: pool), lowercase only'),
      'deploy-target?': DeployTargetRefSchema,
      'disk-size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
        .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
        .describe('Nodepool instances disk size in GiB'),
      'nvidia-mig-profiles?': NvidiaMigProfilesSchema,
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
  .input(type({ id: type('string.uuid'), 'sks-nodepool-id': type('string.uuid') }))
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
  .input(
    type({
      id: type('string.uuid'),
      authority: type("'control-plane' | 'aggregation' | 'kubelet'"),
    }),
  )
  .output(type({ 'cacert?': 'string' }))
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
    type({
      id: type('string.uuid'),
      'sks-nodepool-id': type('string.uuid'),
      size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Number of instances'),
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'sks-nodepool-id': type('string.uuid'),
      'instances?': type('string.uuid[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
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
  .output(type({ 'sks-clusters?': type(SksClusterSchema).array() }))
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
    type({
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Cluster description'),
      'labels?': SksClusterLabelsSchema.describe('Cluster Labels'),
      'cni?': type("'calico' | 'cilium'").describe('Cluster CNI'),
      'auto-upgrade?': type('boolean').describe(
        'Enable auto upgrade of the control plane to the latest patch version available',
      ),
      'networking?': NetworkingSchema.describe('Cluster networking configuration'),
      'oidc?': SksOidcSchema.describe('Cluster OpenID configmap'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Cluster name'),
      'create-default-security-group?': type('boolean | null').describe(
        'Creates an ad-hoc security group based on the choice of the selected CNI',
      ),
      'enable-kube-proxy?': type('boolean').describe(
        'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
      ),
      level: type("'starter' | 'pro'").describe('Cluster service level'),
      'feature-gates?': type('string[]')
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('A list of Kubernetes-only Alpha features to enable for API server component'),
      'addons?': type(
        "'exoscale-cloud-controller' | 'exoscale-container-storage-interface' | 'metrics-server' | 'karpenter'",
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Cluster addons'),
      'audit?': SksAuditCreateSchema.describe('Kubernetes Audit Log Configuration'),
      version: type('string').describe('Control plane Kubernetes version'),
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Cluster description'),
      'labels?': SksClusterLabelsSchema,
      'auto-upgrade?': type('boolean').describe(
        'Enable auto upgrade of the control plane to the latest patch version available',
      ),
      'oidc?': SksOidcSchema,
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Cluster name'),
      'enable-operators-ca?': type('boolean').describe(
        'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
      ),
      'feature-gates?': type(
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
        .or('null')
        .describe('A list of Kubernetes-only Alpha features to enable for API server component'),
      'addons?': type(
        "'exoscale-cloud-controller' | 'exoscale-container-storage-interface' | 'metrics-server' | 'karpenter'",
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Cluster addons'),
      'audit?': SksAuditUpdateSchema,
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ '[string]': 'unknown' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSksClusterIdRotateCcmCredentials = os
  .route({
    method: 'PUT',
    path: '/sks-cluster/{id}/rotate-ccm-credentials',
    tags: ['cluster'],
    summary: 'Rotate Exoscale CCM credentials',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'nodepool?': 'string' }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'exoscale-nodeclass?': 'string' }))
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
    type({
      id: type('string.uuid'),
      'anti-affinity-groups?': type(type(AntiAffinityGroupRefSchema).array())
        .and(type('unknown[] <= 8'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Nodepool Anti-affinity Groups'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Nodepool description'),
      'public-ip-assignment?': type("'inet4' | 'dual'").describe(
        'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
      ),
      'labels?': SksNodepoolLabelsSchema,
      'taints?': SksNodepoolTaintsSchema,
      'security-groups?': type(type(SecurityGroupRefSchema).array())
        .and(type('unknown[] <= 16'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Nodepool Security Groups'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Nodepool name, lowercase only'),
      'instance-type': InstanceTypeRefSchema,
      'private-networks?': type(type(PrivateNetworkRefSchema).array())
        .and(type('unknown[] <= 16'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Nodepool Private Networks'),
      size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('Number of instances'),
      'kubelet-image-gc?': KubeletImageGcSchema,
      'instance-prefix?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Prefix to apply to instances names (default: pool), lowercase only'),
      'deploy-target?': DeployTargetRefSchema,
      'addons?': type("'storage-lvm'[]")
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Nodepool addons'),
      'disk-size': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
        .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
        .describe('Nodepool instances disk size in GiB'),
      'nvidia-mig-profiles?': NvidiaMigProfilesSchema,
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      version: type('string').describe('Control plane Kubernetes version'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
