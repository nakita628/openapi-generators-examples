import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DbaasEndpointExternalPrometheusOutputSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointPrometheusRouter = t.router({
  getDbaasExternalEndpointPrometheusEndpointId: t.procedure
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(DbaasEndpointExternalPrometheusOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointPrometheusEndpointId: t.procedure
    .input(
      z.object({
        'endpoint-id': z.uuid(),
        settings: z
          .object({
            'basic-auth-password': z
              .string()
              .min(8)
              .max(64)
              .meta({ description: 'Prometheus basic authentication password' })
              .exactOptional(),
            'basic-auth-username': z
              .string()
              .regex(/^[a-z0-9\-@_]{5,32}$/)
              .min(5)
              .max(32)
              .meta({ description: 'Prometheus basic authentication username' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasExternalEndpointPrometheusEndpointId: t.procedure
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasExternalEndpointPrometheusName: t.procedure
    .input(
      z.object({
        name: z.string(),
        settings: z
          .object({
            'basic-auth-password': z
              .string()
              .min(8)
              .max(64)
              .meta({ description: 'Prometheus basic authentication password' })
              .exactOptional(),
            'basic-auth-username': z
              .string()
              .regex(/^[a-z0-9\-@_]{5,32}$/)
              .min(5)
              .max(32)
              .meta({ description: 'Prometheus basic authentication username' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
