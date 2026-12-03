import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getSystemFunctions: t.procedure.output(v.array(FunctionStatusSchema)).query(() => {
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
      v.object({
        functionName: v.string(),
        serviceName: v.pipe(
          v.string(),
          v.description('Name of deployed function'),
          v.metadata({ examples: ['nodeinfo'] }),
        ),
        namespace: v.pipe(
          v.string(),
          v.description('Namespace the function is deployed to.'),
          v.metadata({ examples: ['openfaas-fn'] }),
        ),
        replicas: v.pipe(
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
          v.description('Number of replicas to scale to'),
          v.metadata({ examples: [2] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemFunctionFunctionName: t.procedure
    .input(v.object({ functionName: v.string(), namespace: v.optional(v.string()) }))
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
      v.object({
        name: v.string(),
        namespace: v.optional(v.string()),
        instance: v.optional(v.string()),
        tail: v.optional(v.pipe(v.number(), v.integer())),
        follow: v.optional(v.boolean()),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemNamespaces: t.procedure.output(ListNamespaceResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
