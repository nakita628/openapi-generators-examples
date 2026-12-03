import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateAiApiKeyRequestSchema,
  CreateAiApiKeyResponseSchema,
  CreateDeploymentRequestSchema,
  CreateModelRequestSchema,
  GetAiApiKeyResponseSchema,
  GetDeploymentLogsResponseSchema,
  GetDeploymentResponseSchema,
  GetInferenceEngineHelpResponseSchema,
  GetModelResponseSchema,
  InferenceEngineVersionSchema,
  ListAiApiKeysResponseSchema,
  ListAiInstanceTypesResponseSchema,
  ListDeploymentsResponseSchema,
  ListModelsResponseSchema,
  OperationSchema,
  OrgConsumptionQuotaResponseSchema,
  RevealAiApiKeyResponseSchema,
  RevealDeploymentApiKeyResponseSchema,
  RotateAiApiKeyResponseSchema,
  UpdateAiApiKeyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const aiRouter = t.router({
  getAiHelpInferenceEngineParameters: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(GetInferenceEngineHelpResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiModel: t.procedure.output(Schema.toStandardSchemaV1(ListModelsResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAiModel: t.procedure
    .input(Schema.toStandardSchemaV1(CreateModelRequestSchema))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiDeploymentIdScale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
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
            .annotate({ description: 'Number of replicas (>=0)' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiDeployment: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ visibility: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(ListDeploymentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiDeployment: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDeploymentRequestSchema))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiApiKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(GetAiApiKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiApiKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAiApiKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Human-readable name for the AI API key' }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAiApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiApiKeyIdRotate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(RotateAiApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiDeploymentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(GetDeploymentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiDeploymentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAiDeploymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'inference-engine-version': Schema.optionalKey(InferenceEngineVersionSchema),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Deployment name' }),
          ),
          'inference-engine-parameters': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Optional extra inference engine server CLI args',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiInstanceType: t.procedure
    .output(Schema.toStandardSchemaV1(ListAiInstanceTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiModelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(GetModelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiModelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiApiKeyIdReveal: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(RevealAiApiKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiApiKey: t.procedure
    .output(Schema.toStandardSchemaV1(ListAiApiKeysResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiApiKey: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAiApiKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAiApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiQuota: t.procedure
    .output(Schema.toStandardSchemaV1(OrgConsumptionQuotaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiDeploymentIdApiKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(RevealDeploymentApiKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiDeploymentIdLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          stream: Schema.optionalKey(Schema.Boolean),
          tail: Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDeploymentLogsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
