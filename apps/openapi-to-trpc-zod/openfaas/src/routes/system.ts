import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeleteFunctionRequestSchema,
  FunctionDeploymentSchema,
  FunctionStatusSchema,
  GatewayInfoSchema,
  ListNamespaceResponseSchema,
  PrometheusAlertSchema,
  SecretDescriptionSchema,
  SecretSchema,
} from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  getSystemInfo: t.procedure.output(GatewayInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemAlert: t.procedure.input(PrometheusAlertSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemFunctions: t.procedure.output(z.array(FunctionStatusSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSystemFunctions: t.procedure.input(FunctionDeploymentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemFunctions: t.procedure.input(FunctionDeploymentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSystemFunctions: t.procedure.input(DeleteFunctionRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemScaleFunctionFunctionName: t.procedure
    .input(
      z.object({
        functionName: z.string(),
        serviceName: z
          .string()
          .meta({ description: 'Name of deployed function', examples: ['nodeinfo'] }),
        namespace: z
          .string()
          .meta({
            description: 'Namespace the function is deployed to.',
            examples: ['openfaas-fn'],
          }),
        replicas: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'Number of replicas to scale to', examples: [2] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemFunctionFunctionName: t.procedure
    .input(z.object({ functionName: z.string(), namespace: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemSecrets: t.procedure.output(SecretDescriptionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSystemSecrets: t.procedure.input(SecretSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemSecrets: t.procedure.input(SecretSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSystemSecrets: t.procedure.input(SecretDescriptionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemLogs: t.procedure
    .input(
      z.object({
        name: z.string(),
        namespace: z.string().exactOptional(),
        instance: z.string().exactOptional(),
        tail: z.int().exactOptional(),
        follow: z.boolean().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemNamespaces: t.procedure.output(ListNamespaceResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
