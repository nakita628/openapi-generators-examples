import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ version: z.string().exactOptional() }))
    .output(GetInferenceEngineHelpResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiModel: t.procedure.output(ListModelsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAiModel: t.procedure
    .input(CreateModelRequestSchema)
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiDeploymentIdScale: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        replicas: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'Number of replicas (>=0)' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiDeployment: t.procedure
    .input(z.object({ visibility: z.string().exactOptional() }))
    .output(ListDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiDeployment: t.procedure
    .input(CreateDeploymentRequestSchema)
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiApiKeyId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(GetAiApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiApiKeyId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAiApiKeyId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .regex(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/)
          .min(1)
          .max(50)
          .meta({ description: 'Human-readable name for the AI API key' })
          .exactOptional(),
        scope: z
          .string()
          .meta({
            description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
          })
          .exactOptional(),
      }),
    )
    .output(UpdateAiApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiApiKeyIdRotate: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(RotateAiApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiDeploymentId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(GetDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiDeploymentId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAiDeploymentId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'inference-engine-version': InferenceEngineVersionSchema.exactOptional(),
        name: z.string().min(1).meta({ description: 'Deployment name' }).exactOptional(),
        'inference-engine-parameters': z
          .array(z.string())
          .meta({ description: 'Optional extra inference engine server CLI args' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiInstanceType: t.procedure.output(ListAiInstanceTypesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAiModelId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(GetModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiModelId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiApiKeyIdReveal: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(RevealAiApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiApiKey: t.procedure.output(ListAiApiKeysResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAiApiKey: t.procedure
    .input(CreateAiApiKeyRequestSchema)
    .output(CreateAiApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiQuota: t.procedure.output(OrgConsumptionQuotaResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAiDeploymentIdApiKey: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(RevealDeploymentApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiDeploymentIdLogs: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        stream: z.boolean().exactOptional(),
        tail: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(GetDeploymentLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
