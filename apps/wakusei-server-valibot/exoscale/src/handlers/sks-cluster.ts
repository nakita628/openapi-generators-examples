import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'sks-nodepool-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'sks-nodepool-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'anti-affinity-groups': v.optional(
        v.pipe(
          v.pipe(
            v.array(AntiAffinityGroupRefSchema),
            v.maxLength(8),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Nodepool Anti-affinity Groups'),
        ),
      ),
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Nodepool description')),
      ),
      'public-ip-assignment': v.optional(
        v.pipe(
          v.picklist(['inet4', 'dual']),
          v.description(
            'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
          ),
        ),
      ),
      labels: v.optional(SksNodepoolLabelsSchema),
      taints: v.optional(SksNodepoolTaintsSchema),
      'security-groups': v.optional(
        v.pipe(
          v.pipe(
            v.array(SecurityGroupRefSchema),
            v.maxLength(16),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Nodepool Security Groups'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Nodepool name, lowercase only'),
        ),
      ),
      'instance-type': v.optional(InstanceTypeRefSchema),
      'private-networks': v.optional(
        v.pipe(
          v.pipe(
            v.array(PrivateNetworkRefSchema),
            v.maxLength(16),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Nodepool Private Networks'),
        ),
      ),
      'kubelet-image-gc': v.optional(KubeletImageGcSchema),
      'instance-prefix': v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
          v.description(
            'Prefix to apply to managed instances names (default: pool), lowercase only',
          ),
        ),
      ),
      'deploy-target': v.optional(DeployTargetRefSchema),
      'disk-size': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(20n),
            v.maxValue(51200n),
          ),
          v.description('Nodepool instances disk size in GiB'),
        ),
      ),
      'nvidia-mig-profiles': v.optional(NvidiaMigProfilesSchema),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'sks-nodepool-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      authority: v.picklist(['control-plane', 'aggregation', 'kubelet']),
    }),
  )
  .output(v.partial(v.object({ cacert: v.string() })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'sks-nodepool-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description('Number of instances'),
      ),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'sks-nodepool-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      instances: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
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
  .output(v.partial(v.object({ 'sks-clusters': v.array(SksClusterSchema) })))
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
    v.object({
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('Cluster description'),
        ),
      ),
      labels: v.optional(v.pipe(SksClusterLabelsSchema, v.description('Cluster Labels'))),
      cni: v.optional(v.pipe(v.picklist(['calico', 'cilium']), v.description('Cluster CNI'))),
      'auto-upgrade': v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Enable auto upgrade of the control plane to the latest patch version available',
          ),
        ),
      ),
      networking: v.optional(
        v.pipe(NetworkingSchema, v.description('Cluster networking configuration')),
      ),
      oidc: v.optional(v.pipe(SksOidcSchema, v.description('Cluster OpenID configmap'))),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Cluster name'),
      ),
      'create-default-security-group': v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Creates an ad-hoc security group based on the choice of the selected CNI'),
        ),
      ),
      'enable-kube-proxy': v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
          ),
        ),
      ),
      level: v.pipe(v.picklist(['starter', 'pro']), v.description('Cluster service level')),
      'feature-gates': v.optional(
        v.pipe(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'A list of Kubernetes-only Alpha features to enable for API server component',
          ),
        ),
      ),
      addons: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.picklist([
                'exoscale-cloud-controller',
                'exoscale-container-storage-interface',
                'metrics-server',
                'karpenter',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Cluster addons'),
        ),
      ),
      audit: v.optional(
        v.pipe(SksAuditCreateSchema, v.description('Kubernetes Audit Log Configuration')),
      ),
      version: v.pipe(v.string(), v.description('Control plane Kubernetes version')),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('Cluster description'),
        ),
      ),
      labels: v.optional(SksClusterLabelsSchema),
      'auto-upgrade': v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Enable auto upgrade of the control plane to the latest patch version available',
          ),
        ),
      ),
      oidc: v.optional(SksOidcSchema),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Cluster name'),
        ),
      ),
      'enable-operators-ca': v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
          ),
        ),
      ),
      'feature-gates': v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          v.description(
            'A list of Kubernetes-only Alpha features to enable for API server component',
          ),
        ),
      ),
      addons: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.picklist([
                'exoscale-cloud-controller',
                'exoscale-container-storage-interface',
                'metrics-server',
                'karpenter',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Cluster addons'),
        ),
      ),
      audit: v.optional(SksAuditUpdateSchema),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.record(v.string(), v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSksClusterIdRotateCcmCredentials = os
  .route({
    method: 'PUT',
    path: '/sks-cluster/{id}/rotate-ccm-credentials',
    tags: ['cluster'],
    summary: 'Rotate Exoscale CCM credentials',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ nodepool: v.string() })))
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ 'exoscale-nodeclass': v.string() })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'anti-affinity-groups': v.optional(
        v.pipe(
          v.pipe(
            v.array(AntiAffinityGroupRefSchema),
            v.maxLength(8),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Nodepool Anti-affinity Groups'),
        ),
      ),
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Nodepool description')),
      ),
      'public-ip-assignment': v.optional(
        v.pipe(
          v.picklist(['inet4', 'dual']),
          v.description(
            'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
          ),
        ),
      ),
      labels: v.optional(SksNodepoolLabelsSchema),
      taints: v.optional(SksNodepoolTaintsSchema),
      'security-groups': v.optional(
        v.pipe(
          v.pipe(
            v.array(SecurityGroupRefSchema),
            v.maxLength(16),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Nodepool Security Groups'),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Nodepool name, lowercase only'),
      ),
      'instance-type': InstanceTypeRefSchema,
      'private-networks': v.optional(
        v.pipe(
          v.pipe(
            v.array(PrivateNetworkRefSchema),
            v.maxLength(16),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Nodepool Private Networks'),
        ),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('Number of instances'),
      ),
      'kubelet-image-gc': v.optional(KubeletImageGcSchema),
      'instance-prefix': v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
          v.description('Prefix to apply to instances names (default: pool), lowercase only'),
        ),
      ),
      'deploy-target': v.optional(DeployTargetRefSchema),
      addons: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.literal('storage-lvm')),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Nodepool addons'),
        ),
      ),
      'disk-size': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(20n),
          v.maxValue(51200n),
        ),
        v.description('Nodepool instances disk size in GiB'),
      ),
      'nvidia-mig-profiles': v.optional(NvidiaMigProfilesSchema),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      version: v.pipe(v.string(), v.description('Control plane Kubernetes version')),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
