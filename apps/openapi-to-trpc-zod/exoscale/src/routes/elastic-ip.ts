import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ElasticIpHealthcheckSchema,
  ElasticIpSchema,
  InstanceRefSchema,
  LabelsSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const elasticIpRouter = t.router({
  getElasticIp: t.procedure
    .output(z.object({ 'elastic-ips': z.array(ElasticIpSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postElasticIp: t.procedure
    .input(
      z.object({
        addressfamily: z
          .enum(['inet4', 'inet6'])
          .meta({ description: 'Elastic IP address family (default: :inet4)' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Elastic IP description' })
          .exactOptional(),
        healthcheck: ElasticIpHealthcheckSchema.meta({
          description: 'Elastic IP healthcheck',
        }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteElasticIpIdField: t.procedure
    .input(z.object({ id: z.uuid(), field: z.literal('description') }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putElasticIpIdDetach: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        instance: InstanceRefSchema.meta({ description: 'Compute instance' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putElasticIpIdAttach: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        instance: InstanceRefSchema.meta({ description: 'Compute instance' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElasticIpId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ElasticIpSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putElasticIpId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Elastic IP description' })
          .exactOptional(),
        healthcheck: ElasticIpHealthcheckSchema.meta({
          description: 'Elastic IP healthcheck',
        }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteElasticIpId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
