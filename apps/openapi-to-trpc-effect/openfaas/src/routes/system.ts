import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
  getSystemInfo: t.procedure.output(Schema.toStandardSchemaV1(GatewayInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemAlert: t.procedure
    .input(Schema.toStandardSchemaV1(PrometheusAlertSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemFunctions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(FunctionStatusSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSystemFunctions: t.procedure
    .input(Schema.toStandardSchemaV1(FunctionDeploymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemFunctions: t.procedure
    .input(Schema.toStandardSchemaV1(FunctionDeploymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSystemFunctions: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFunctionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemScaleFunctionFunctionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          functionName: Schema.String,
          serviceName: Schema.String.annotate({
            description: 'Name of deployed function',
            jsonSchemaExamples: ['nodeinfo'],
          }),
          namespace: Schema.String.annotate({
            description: 'Namespace the function is deployed to.',
            jsonSchemaExamples: ['openfaas-fn'],
          }),
          replicas: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'Number of replicas to scale to', jsonSchemaExamples: [2] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemFunctionFunctionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          functionName: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemSecrets: t.procedure
    .output(Schema.toStandardSchemaV1(SecretDescriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSystemSecrets: t.procedure.input(Schema.toStandardSchemaV1(SecretSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemSecrets: t.procedure.input(Schema.toStandardSchemaV1(SecretSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSystemSecrets: t.procedure
    .input(Schema.toStandardSchemaV1(SecretDescriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
          instance: Schema.optionalKey(Schema.String),
          tail: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          follow: Schema.optionalKey(Schema.Boolean),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemNamespaces: t.procedure
    .output(Schema.toStandardSchemaV1(ListNamespaceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
