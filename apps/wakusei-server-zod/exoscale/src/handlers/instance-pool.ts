import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AntiAffinityGroupRefSchema,
  DeployTargetRefSchema,
  ElasticIpRefSchema,
  InstancePoolSchema,
  InstanceTypeRefSchema,
  LabelsSchema,
  OperationSchema,
  PrivateNetworkRefSchema,
  SecurityGroupRefSchema,
  SshKeyRefSchema,
  TemplateRefSchema,
} from '../components'

export const putInstancePoolIdScale = os
  .route({
    method: 'PUT',
    path: '/instance-pool/{id}:scale',
    tags: ['instance-pool'],
    summary: 'Scale an Instance Pool',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative())
        .meta({ description: 'Number of managed Instances' }),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancePool = os
  .route({
    method: 'GET',
    path: '/instance-pool',
    tags: ['instance-pool'],
    summary: 'List Instance Pools',
    successDescription: '200',
  })
  .output(z.object({ 'instance-pools': z.array(InstancePoolSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstancePool = os
  .route({
    method: 'POST',
    path: '/instance-pool',
    tags: ['instance-pool'],
    summary: 'Create an Instance Pool',
    successDescription: '200',
  })
  .input(
    z.object({
      'application-consistent-snapshot-enabled': z
        .boolean()
        .meta({ description: 'Enable application consistent snapshots' })
        .exactOptional(),
      'anti-affinity-groups': z
        .array(AntiAffinityGroupRefSchema)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'Instance Pool Anti-affinity Groups' })
        .exactOptional(),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Instance Pool description' })
        .exactOptional(),
      'public-ip-assignment': z
        .enum(['inet4', 'dual', 'none'])
        .meta({
          description:
            "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
        })
        .exactOptional(),
      labels: LabelsSchema.meta({ description: 'Instance Pool Labels' }).exactOptional(),
      'security-groups': z
        .array(SecurityGroupRefSchema)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'Instance Pool Security Groups' })
        .exactOptional(),
      'elastic-ips': z
        .array(ElasticIpRefSchema)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'Instances Elastic IPs' })
        .exactOptional(),
      name: z.string().min(1).max(255).meta({ description: 'Instance Pool name' }),
      'instance-type': InstanceTypeRefSchema.meta({ description: 'Instances type' }),
      'min-available': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative())
        .meta({ description: 'Minimum number of running Instances' })
        .exactOptional(),
      'private-networks': z
        .array(PrivateNetworkRefSchema)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'Instance Pool Private Networks' })
        .exactOptional(),
      template: TemplateRefSchema.meta({ description: 'Instances template' }),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().positive())
        .meta({ description: 'Number of Instances' }),
      'ssh-key': SshKeyRefSchema.meta({ description: 'Instances SSH key' }).exactOptional(),
      'instance-prefix': z
        .string()
        .min(1)
        .max(30)
        .meta({ description: 'Prefix to apply to Instances names (default: pool)' })
        .exactOptional(),
      'user-data': z
        .string()
        .min(1)
        .max(32768)
        .meta({ description: 'Instances Cloud-init user-data' })
        .exactOptional(),
      'deploy-target': DeployTargetRefSchema.meta({
        description: 'Deploy Target to deploy Instances on',
      }).exactOptional(),
      'ipv6-enabled': z
        .boolean()
        .meta({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' })
        .exactOptional(),
      'disk-size': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(10n).max(51200n))
        .meta({ description: 'Instances disk size in GiB' }),
      'ssh-keys': z
        .array(SshKeyRefSchema)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'Instances SSH Keys' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstancePoolId = os
  .route({
    method: 'GET',
    path: '/instance-pool/{id}',
    tags: ['instance-pool'],
    summary: 'Retrieve Instance Pool details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(InstancePoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstancePoolId = os
  .route({
    method: 'PUT',
    path: '/instance-pool/{id}',
    tags: ['instance-pool'],
    summary: 'Update an Instance Pool',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      'application-consistent-snapshot-enabled': z
        .boolean()
        .meta({ description: 'Enable application consistent snapshots' })
        .exactOptional(),
      'anti-affinity-groups': z
        .array(AntiAffinityGroupRefSchema)
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .meta({ description: 'Instance Pool Anti-affinity Groups' })
        .exactOptional(),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Instance Pool description' })
        .exactOptional(),
      'public-ip-assignment': z
        .enum(['inet4', 'dual'])
        .meta({ description: 'Determines public IP assignment of the Instances.' })
        .exactOptional(),
      labels: LabelsSchema.exactOptional(),
      'security-groups': z
        .array(SecurityGroupRefSchema)
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .meta({ description: 'Instance Pool Security Groups' })
        .exactOptional(),
      'elastic-ips': z
        .array(ElasticIpRefSchema)
        .nullable()
        .meta({ description: 'Instances Elastic IPs' })
        .exactOptional(),
      name: z.string().min(1).max(255).meta({ description: 'Instance Pool name' }).exactOptional(),
      'instance-type': InstanceTypeRefSchema.exactOptional(),
      'min-available': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative())
        .nullable()
        .meta({ description: 'Minimum number of running Instances' })
        .exactOptional(),
      'private-networks': z
        .array(PrivateNetworkRefSchema)
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .meta({ description: 'Instance Pool Private Networks' })
        .exactOptional(),
      template: TemplateRefSchema.exactOptional(),
      'ssh-key': SshKeyRefSchema.exactOptional(),
      'instance-prefix': z
        .string()
        .nullable()
        .meta({ description: 'Prefix to apply to Instances names (default: pool)' })
        .exactOptional(),
      'user-data': z
        .string()
        .min(1)
        .nullable()
        .meta({ description: 'Instances Cloud-init user-data' })
        .exactOptional(),
      'deploy-target': DeployTargetRefSchema.exactOptional(),
      'ipv6-enabled': z
        .boolean()
        .meta({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' })
        .exactOptional(),
      'disk-size': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(10n).max(51200n))
        .meta({ description: 'Instances disk size in GiB' })
        .exactOptional(),
      'ssh-keys': z
        .array(SshKeyRefSchema)
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .meta({ description: 'Instances SSH keys' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstancePoolId = os
  .route({
    method: 'DELETE',
    path: '/instance-pool/{id}',
    tags: ['instance-pool'],
    summary: 'Delete an Instance Pool',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstancePoolIdField = os
  .route({
    method: 'DELETE',
    path: '/instance-pool/{id}/{field}',
    tags: ['instance-pool'],
    summary: 'Reset an Instance Pool field to its default value',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      field: z.enum([
        'anti-affinity-groups',
        'description',
        'labels',
        'security-groups',
        'elastic-ips',
        'private-networks',
        'ssh-key',
        'user-data',
        'deploy-target',
        'ipv6-enabled',
      ]),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstancePoolIdEvict = os
  .route({
    method: 'PUT',
    path: '/instance-pool/{id}:evict',
    tags: ['instance-pool'],
    summary: 'Evict Instance Pool members',
    description:
      'This operation evicts the specified Compute instances member from the Instance Pool, shrinking it to `&lt;current pool size&gt; - &lt;# evicted members&gt;`.',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid(), instances: z.array(z.uuid()).exactOptional() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
