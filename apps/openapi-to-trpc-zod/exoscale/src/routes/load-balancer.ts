import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InstancePoolSchema,
  LabelsSchema,
  LoadBalancerSchema,
  LoadBalancerServiceHealthcheckSchema,
  LoadBalancerServiceSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const loadBalancerRouter = t.router({
  getLoadBalancerIdServiceServiceId: t.procedure
    .input(z.object({ id: z.uuid(), 'service-id': z.uuid() }))
    .output(LoadBalancerServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLoadBalancerIdServiceServiceId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'service-id': z.uuid(),
        name: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer Service name' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer Service description' })
          .exactOptional(),
        protocol: z
          .enum(['tcp', 'udp'])
          .meta({ description: 'Network traffic protocol' })
          .exactOptional(),
        strategy: z
          .enum(['round-robin', 'maglev-hash', 'source-hash'])
          .meta({ description: 'Load balancing strategy' })
          .exactOptional(),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: "Port exposed on the Load Balancer's public IP" })
          .exactOptional(),
        'target-port': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({
            description:
              'Port on which the network traffic will be forwarded to on the receiving instance',
          })
          .exactOptional(),
        healthcheck: LoadBalancerServiceHealthcheckSchema.meta({
          description: 'Healthcheck configuration',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLoadBalancerIdServiceServiceId: t.procedure
    .input(z.object({ id: z.uuid(), 'service-id': z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLoadBalancer: t.procedure
    .output(z.object({ 'load-balancers': z.array(LoadBalancerSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLoadBalancer: t.procedure
    .input(
      z.object({
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer description' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Load Balancer name' }),
        labels: LabelsSchema.meta({ description: 'Load balancer labels' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLoadBalancerIdField: t.procedure
    .input(z.object({ id: z.uuid(), field: z.enum(['description', 'labels']) }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLoadBalancerIdServiceServiceIdField: t.procedure
    .input(z.object({ id: z.uuid(), 'service-id': z.uuid(), field: z.literal('description') }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLoadBalancerIdService: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1).max(255).meta({ description: 'Load Balancer Service name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer Service description' })
          .exactOptional(),
        'instance-pool': InstancePoolSchema.meta({
          description: 'Instance Pool to forward traffic to',
        }),
        protocol: z.enum(['tcp', 'udp']).meta({ description: 'Network traffic protocol' }),
        strategy: z
          .enum(['round-robin', 'maglev-hash', 'source-hash'])
          .meta({ description: 'Load balancing strategy' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: "Port exposed on the Load Balancer's public IP" }),
        'target-port': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({
            description:
              'Port on which the network traffic will be forwarded to on the receiving instance',
          }),
        healthcheck: LoadBalancerServiceHealthcheckSchema.meta({
          description: 'Healthcheck configuration',
        }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLoadBalancerId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(LoadBalancerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLoadBalancerId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Load Balancer name' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer description' })
          .exactOptional(),
        labels: LabelsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLoadBalancerId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
