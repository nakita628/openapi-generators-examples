import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const instancePoolRouter = t.router({
  putInstancePoolIdScale: t.procedure
    .input(
      v.object({
        id: v.pipe(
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
          v.description('Number of managed Instances'),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancePool: t.procedure
    .output(v.partial(v.object({ 'instance-pools': v.array(InstancePoolSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancePool: t.procedure
    .input(
      v.object({
        'application-consistent-snapshot-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable application consistent snapshots')),
        ),
        'anti-affinity-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(AntiAffinityGroupRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Pool Anti-affinity Groups'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Instance Pool description'),
          ),
        ),
        'public-ip-assignment': v.optional(
          v.pipe(
            v.picklist(['inet4', 'dual', 'none']),
            v.description(
              "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
            ),
          ),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('Instance Pool Labels'))),
        'security-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(SecurityGroupRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Pool Security Groups'),
          ),
        ),
        'elastic-ips': v.optional(
          v.pipe(
            v.pipe(
              v.array(ElasticIpRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instances Elastic IPs'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Instance Pool name'),
        ),
        'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Instances type')),
        'min-available': v.optional(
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
              v.minValue(0n),
            ),
            v.description('Minimum number of running Instances'),
          ),
        ),
        'private-networks': v.optional(
          v.pipe(
            v.pipe(
              v.array(PrivateNetworkRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Pool Private Networks'),
          ),
        ),
        template: v.pipe(TemplateRefSchema, v.description('Instances template')),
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
          v.description('Number of Instances'),
        ),
        'ssh-key': v.optional(v.pipe(SshKeyRefSchema, v.description('Instances SSH key'))),
        'instance-prefix': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
            v.description('Prefix to apply to Instances names (default: pool)'),
          ),
        ),
        'user-data': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
            v.description('Instances Cloud-init user-data'),
          ),
        ),
        'deploy-target': v.optional(
          v.pipe(DeployTargetRefSchema, v.description('Deploy Target to deploy Instances on')),
        ),
        'ipv6-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable IPv6. DEPRECATED: use `public-ip-assignments`.'),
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
            v.minValue(10n),
            v.maxValue(51200n),
          ),
          v.description('Instances disk size in GiB'),
        ),
        'ssh-keys': v.optional(
          v.pipe(
            v.pipe(
              v.array(SshKeyRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instances SSH Keys'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancePoolId: t.procedure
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
    .output(InstancePoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstancePoolId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'application-consistent-snapshot-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable application consistent snapshots')),
        ),
        'anti-affinity-groups': v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(AntiAffinityGroupRefSchema),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('Instance Pool Anti-affinity Groups'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Instance Pool description'),
          ),
        ),
        'public-ip-assignment': v.optional(
          v.pipe(
            v.picklist(['inet4', 'dual']),
            v.description('Determines public IP assignment of the Instances.'),
          ),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('Instance Pool Labels'))),
        'security-groups': v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(SecurityGroupRefSchema),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('Instance Pool Security Groups'),
          ),
        ),
        'elastic-ips': v.optional(
          v.pipe(v.nullable(v.array(ElasticIpRefSchema)), v.description('Instances Elastic IPs')),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Instance Pool name'),
          ),
        ),
        'instance-type': v.optional(v.pipe(InstanceTypeRefSchema, v.description('Instances type'))),
        'min-available': v.optional(
          v.pipe(
            v.nullable(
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
            ),
            v.description('Minimum number of running Instances'),
          ),
        ),
        'private-networks': v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(PrivateNetworkRefSchema),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('Instance Pool Private Networks'),
          ),
        ),
        template: v.optional(v.pipe(TemplateRefSchema, v.description('Instances template'))),
        'ssh-key': v.optional(
          v.pipe(v.nullable(SshKeyRefSchema), v.description('Instances SSH key')),
        ),
        'instance-prefix': v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Prefix to apply to Instances names (default: pool)'),
          ),
        ),
        'user-data': v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description('Instances Cloud-init user-data'),
          ),
        ),
        'deploy-target': v.optional(
          v.pipe(v.nullable(DeployTargetRefSchema), v.description('Instance Pool Deploy Target')),
        ),
        'ipv6-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable IPv6. DEPRECATED: use `public-ip-assignments`.'),
          ),
        ),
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
              v.minValue(10n),
              v.maxValue(51200n),
            ),
            v.description('Instances disk size in GiB'),
          ),
        ),
        'ssh-keys': v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(SshKeyRefSchema),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('Instances SSH keys'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancePoolId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancePoolIdField: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        field: v.picklist([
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstancePoolIdEvict: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        instances: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
