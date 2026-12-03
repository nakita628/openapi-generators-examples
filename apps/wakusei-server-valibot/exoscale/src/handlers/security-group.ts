import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  InstanceSchema,
  OperationSchema,
  SecurityGroupResourceSchema,
  SecurityGroupSchema,
} from '../components'

export const deleteSecurityGroupIdRulesRuleId = os
  .route({
    method: 'DELETE',
    path: '/security-group/{id}/rules/{rule-id}',
    tags: ['security-group'],
    summary: 'Delete a Security Group rule',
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
      'rule-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityGroup = os
  .route({
    method: 'GET',
    path: '/security-group',
    tags: ['security-group'],
    summary: 'List Security Groups.',
    description:
      'Lists security groups. When visibility is set to public, lists public security groups.\nPublic security groups are objects maintained by Exoscale which contain source addresses for\nrelevant services hosted by Exoscale. They can be used a source in ingress rules and as a destination\nin egress rules.',
    successDescription: '200',
  })
  .input(v.object({ visibility: v.optional(v.picklist(['private', 'public'])) }))
  .output(v.partial(v.object({ 'security-groups': v.array(SecurityGroupSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityGroup = os
  .route({
    method: 'POST',
    path: '/security-group',
    tags: ['security-group'],
    summary: 'Create a Security Group',
    successDescription: '200',
  })
  .input(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Security Group name'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Security Group description'),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityGroupId = os
  .route({
    method: 'GET',
    path: '/security-group/{id}',
    tags: ['security-group'],
    summary: 'Retrieve Security Group details',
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
  .output(SecurityGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityGroupId = os
  .route({
    method: 'DELETE',
    path: '/security-group/{id}',
    tags: ['security-group'],
    summary: 'Delete a Security Group',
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

export const putSecurityGroupIdAttach = os
  .route({
    method: 'PUT',
    path: '/security-group/{id}:attach',
    tags: ['security-group'],
    summary: 'Attach a Compute instance to a Security Group',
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
      instance: InstanceSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityGroupIdRules = os
  .route({
    method: 'POST',
    path: '/security-group/{id}/rules',
    tags: ['security-group'],
    summary: 'Create a Security Group rule',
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
      'flow-direction': v.pipe(
        v.picklist(['ingress', 'egress']),
        v.description('Network flow direction to match'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Security Group rule description'),
        ),
      ),
      network: v.optional(v.pipe(v.string(), v.description('CIDR-formatted network allowed'))),
      'security-group': v.optional(SecurityGroupResourceSchema),
      protocol: v.pipe(
        v.picklist(['tcp', 'esp', 'icmp', 'udp', 'gre', 'ah', 'ipip', 'icmpv6']),
        v.description('Network protocol'),
      ),
      icmp: v.optional(
        v.pipe(
          v.partial(
            v.object({
              code: v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(-1n),
                  v.maxValue(254n),
                ),
              ),
              type: v.nullable(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(-1n),
                  v.maxValue(254n),
                ),
              ),
            }),
          ),
          v.description('ICMP details (default: -1 (ANY))'),
        ),
      ),
      'start-port': v.optional(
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
            v.minValue(1n),
            v.maxValue(65535n),
          ),
          v.description('Start port of the range'),
        ),
      ),
      'end-port': v.optional(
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
            v.minValue(1n),
            v.maxValue(65535n),
          ),
          v.description('End port of the range'),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityGroupIdRemoveSource = os
  .route({
    method: 'PUT',
    path: '/security-group/{id}:remove-source',
    tags: ['security-group'],
    summary: 'Remove an external source from a Security Group',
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
      cidr: v.pipe(v.string(), v.description('CIDR-formatted network to remove')),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityGroupIdDetach = os
  .route({
    method: 'PUT',
    path: '/security-group/{id}:detach',
    tags: ['security-group'],
    summary: 'Detach a Compute instance from a Security Group',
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
      instance: InstanceSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecurityGroupIdAddSource = os
  .route({
    method: 'PUT',
    path: '/security-group/{id}:add-source',
    tags: ['security-group'],
    summary: 'Add an external source as a member of a Security Group',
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
      cidr: v.pipe(v.string(), v.description('CIDR-formatted network to add')),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
