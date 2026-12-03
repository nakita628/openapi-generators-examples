import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string.uuid'),
      size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Number of managed Instances'),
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
  .output(type({ 'instance-pools?': type(InstancePoolSchema).array() }))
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
    type({
      'application-consistent-snapshot-enabled?': type('boolean').describe(
        'Enable application consistent snapshots',
      ),
      'anti-affinity-groups?': type(AntiAffinityGroupRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instance Pool Anti-affinity Groups'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Instance Pool description'),
      'public-ip-assignment?': type("'inet4' | 'dual' | 'none'").describe(
        "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
      ),
      'labels?': LabelsSchema.describe('Instance Pool Labels'),
      'security-groups?': type(SecurityGroupRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instance Pool Security Groups'),
      'elastic-ips?': type(ElasticIpRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instances Elastic IPs'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Instance Pool name'),
      'instance-type': InstanceTypeRefSchema.describe('Instances type'),
      'min-available?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Minimum number of running Instances'),
      'private-networks?': type(PrivateNetworkRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instance Pool Private Networks'),
      template: TemplateRefSchema.describe('Instances template'),
      size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('Number of Instances'),
      'ssh-key?': SshKeyRefSchema.describe('Instances SSH key'),
      'instance-prefix?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Prefix to apply to Instances names (default: pool)'),
      'user-data?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
        .describe('Instances Cloud-init user-data'),
      'deploy-target?': DeployTargetRefSchema.describe('Deploy Target to deploy Instances on'),
      'ipv6-enabled?': type('boolean').describe(
        'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
      ),
      'disk-size': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
        .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
        .describe('Instances disk size in GiB'),
      'ssh-keys?': type(SshKeyRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instances SSH Keys'),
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'application-consistent-snapshot-enabled?': type('boolean').describe(
        'Enable application consistent snapshots',
      ),
      'anti-affinity-groups?': type(
        type(AntiAffinityGroupRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
        .or('null')
        .describe('Instance Pool Anti-affinity Groups'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Instance Pool description'),
      'public-ip-assignment?': type("'inet4' | 'dual'").describe(
        'Determines public IP assignment of the Instances.',
      ),
      'labels?': LabelsSchema,
      'security-groups?': type(
        type(SecurityGroupRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
        .or('null')
        .describe('Instance Pool Security Groups'),
      'elastic-ips?': type(type(ElasticIpRefSchema).array())
        .or('null')
        .describe('Instances Elastic IPs'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Instance Pool name'),
      'instance-type?': InstanceTypeRefSchema,
      'min-available?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      )
        .or('null')
        .describe('Minimum number of running Instances'),
      'private-networks?': type(
        type(PrivateNetworkRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
        .or('null')
        .describe('Instance Pool Private Networks'),
      'template?': TemplateRefSchema,
      'ssh-key?': SshKeyRefSchema,
      'instance-prefix?': type('string | null').describe(
        'Prefix to apply to Instances names (default: pool)',
      ),
      'user-data?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe('Instances Cloud-init user-data'),
      'deploy-target?': DeployTargetRefSchema,
      'ipv6-enabled?': type('boolean').describe(
        'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
      ),
      'disk-size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
        .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
        .describe('Instances disk size in GiB'),
      'ssh-keys?': type(
        type(SshKeyRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
        .or('null')
        .describe('Instances SSH keys'),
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      field: type(
        "'anti-affinity-groups' | 'description' | 'labels' | 'security-groups' | 'elastic-ips' | 'private-networks' | 'ssh-key' | 'user-data' | 'deploy-target' | 'ipv6-enabled'",
      ),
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
  .input(type({ id: type('string.uuid'), 'instances?': type('string.uuid[]') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
