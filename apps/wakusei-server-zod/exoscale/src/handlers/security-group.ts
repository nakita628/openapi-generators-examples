import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.uuid(), 'rule-id': z.uuid() }))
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
  .input(z.object({ visibility: z.enum(['private', 'public']).exactOptional() }))
  .output(z.object({ 'security-groups': z.array(SecurityGroupSchema).exactOptional() }))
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
    z.object({
      name: z.string().min(1).max(255).meta({ description: 'Security Group name' }),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Security Group description' })
        .exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid(), instance: InstanceSchema }))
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
    z.object({
      id: z.uuid(),
      'flow-direction': z
        .enum(['ingress', 'egress'])
        .meta({ description: 'Network flow direction to match' }),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Security Group rule description' })
        .exactOptional(),
      network: z.string().meta({ description: 'CIDR-formatted network allowed' }).exactOptional(),
      'security-group': SecurityGroupResourceSchema.exactOptional(),
      protocol: z
        .enum(['tcp', 'esp', 'icmp', 'udp', 'gre', 'ah', 'ipip', 'icmpv6'])
        .meta({ description: 'Network protocol' }),
      icmp: z
        .object({
          code: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(-1n).max(254n))
            .nullable()
            .exactOptional(),
          type: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(-1n).max(254n))
            .nullable()
            .exactOptional(),
        })
        .meta({ description: 'ICMP details (default: -1 (ANY))' })
        .exactOptional(),
      'start-port': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(65535n))
        .meta({ description: 'Start port of the range' })
        .exactOptional(),
      'end-port': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(65535n))
        .meta({ description: 'End port of the range' })
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      cidr: z.string().meta({ description: 'CIDR-formatted network to remove' }),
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
  .input(z.object({ id: z.uuid(), instance: InstanceSchema }))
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
    z.object({
      id: z.uuid(),
      cidr: z.string().meta({ description: 'CIDR-formatted network to add' }),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
