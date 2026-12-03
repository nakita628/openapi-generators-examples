import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string.uuid'), 'rule-id': type('string.uuid') }))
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
  .input(type({ 'visibility?': type("'private' | 'public'") }))
  .output(type({ 'security-groups?': type(SecurityGroupSchema).array() }))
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
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Security Group name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Security Group description'),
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid'), instance: InstanceSchema }))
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
    type({
      id: type('string.uuid'),
      'flow-direction': type("'ingress' | 'egress'").describe('Network flow direction to match'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Security Group rule description'),
      'network?': type('string').describe('CIDR-formatted network allowed'),
      'security-group?': SecurityGroupResourceSchema,
      protocol: type("'tcp' | 'esp' | 'icmp' | 'udp' | 'gre' | 'ah' | 'ipip' | 'icmpv6'").describe(
        'Network protocol',
      ),
      'icmp?': type({
        'code?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
            .narrow((data, ctx) => data <= 254n || ctx.mustBe('at most 254')),
        ).or('null'),
        'type?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
            .narrow((data, ctx) => data <= 254n || ctx.mustBe('at most 254')),
        ).or('null'),
      }).describe('ICMP details (default: -1 (ANY))'),
      'start-port?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe('Start port of the range'),
      'end-port?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe('End port of the range'),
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
    type({
      id: type('string.uuid'),
      cidr: type('string').describe('CIDR-formatted network to remove'),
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
  .input(type({ id: type('string.uuid'), instance: InstanceSchema }))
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
    type({
      id: type('string.uuid'),
      cidr: type('string').describe('CIDR-formatted network to add'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
