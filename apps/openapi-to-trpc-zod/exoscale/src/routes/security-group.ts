import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InstanceSchema,
  OperationSchema,
  SecurityGroupResourceSchema,
  SecurityGroupSchema,
} from '../components'

const t = initTRPC.create()

export const securityGroupRouter = t.router({
  deleteSecurityGroupIdRulesRuleId: t.procedure
    .input(z.object({ id: z.uuid(), 'rule-id': z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityGroup: t.procedure
    .input(z.object({ visibility: z.enum(['private', 'public']).exactOptional() }))
    .output(z.object({ 'security-groups': z.array(SecurityGroupSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityGroup: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityGroupId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SecurityGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityGroupId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecurityGroupIdAttach: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        instance: InstanceSchema.meta({ description: 'Compute instance' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityGroupIdRules: t.procedure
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
        'security-group': SecurityGroupResourceSchema.meta({
          description: 'Security Group allowed',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecurityGroupIdRemoveSource: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        cidr: z.string().meta({ description: 'CIDR-formatted network to remove' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecurityGroupIdDetach: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        instance: InstanceSchema.meta({ description: 'Compute instance' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecurityGroupIdAddSource: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        cidr: z.string().meta({ description: 'CIDR-formatted network to add' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
