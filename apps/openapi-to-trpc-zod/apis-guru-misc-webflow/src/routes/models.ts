import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DataBundleSchema,
  DataBundlesSchema,
  EmptySchema,
  ModelSchema,
  ModelsSchema,
  PostModelsSchema,
  TrainingSchema,
  TrainingsSchema,
} from '../components'

const t = initTRPC.create()

export const modelsRouter = t.router({
  getModels: t.procedure
    .input(
      z.object({
        owner: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    )
    .output(ModelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModels: t.procedure
    .input(PostModelsSchema)
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModels: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelId: t.procedure
    .input(z.object({ modelId: z.string() }))
    .output(ModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsModelId: t.procedure
    .input(z.object({ modelId: z.string() }))
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelId: t.procedure
    .input(z.object({ modelId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsModelId: t.procedure
    .input(
      z.object({
        modelId: z.string(),
        description: z.string().max(4096).nullable().exactOptional(),
        fieldConfig: z
          .record(
            z.string(),
            z.xor([
              z.object({
                description: z.string().max(4096).nullable().exactOptional(),
                enum: z
                  .array(
                    z
                      .string()
                      .regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                      .min(1)
                      .max(512),
                  )
                  .min(1)
                  .max(500)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
                maxLength: z.int().min(1).max(512).exactOptional(),
                type: z.enum(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
              }),
              z.object({
                fields: z.record(
                  z.string(),
                  z.object({
                    description: z.string().max(4096).nullable().exactOptional(),
                    enum: z
                      .array(
                        z
                          .string()
                          .regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                          .min(1)
                          .max(512),
                      )
                      .min(1)
                      .max(500)
                      .refine((val) => new Set(val).size === val.length)
                      .exactOptional(),
                    maxLength: z.int().min(1).max(512).exactOptional(),
                    type: z.enum(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
                  }),
                ),
                type: z.literal('lines'),
              }),
            ]),
          )
          .exactOptional(),
        height: z.int().min(97).max(1921).exactOptional(),
        metadata: z.object({}).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
        postprocessConfig: z
          .xor([
            z.strictObject({ strategy: z.literal('BEST_FIRST') }),
            z.strictObject({
              parameters: z.object({
                collapse: z.boolean().exactOptional(),
                n: z.int().min(1).max(3),
              }),
              strategy: z.literal('BEST_N_PAGES'),
            }),
          ])
          .exactOptional(),
        preprocessConfig: z
          .strictObject({
            autoRotate: z.boolean(),
            imageQuality: z.enum(['LOW', 'HIGH']),
            maxPages: z.int().min(1).max(3),
          })
          .exactOptional(),
        trainingId: z
          .string()
          .regex(/^las:model-training:[a-f0-9]{32}$/)
          .nullable()
          .exactOptional(),
        width: z.int().min(97).max(1921).exactOptional(),
      }),
    )
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelIdDataBundles: t.procedure
    .input(
      z.object({
        modelId: z.string(),
        status: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    )
    .output(DataBundlesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModelsModelIdDataBundles: t.procedure
    .input(
      z.object({
        modelId: z.string(),
        datasetIds: z
          .array(z.string().regex(/^las:dataset:[a-f0-9]{32}$/))
          .min(1)
          .exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
      }),
    )
    .output(DataBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdDataBundles: t.procedure
    .input(z.object({ modelId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsModelIdDataBundlesDataBundleId: t.procedure
    .input(z.object({ dataBundleId: z.string(), modelId: z.string() }))
    .output(DataBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdDataBundlesDataBundleId: t.procedure
    .input(z.object({ dataBundleId: z.string(), modelId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsModelIdDataBundlesDataBundleId: t.procedure
    .input(
      z.object({
        dataBundleId: z.string(),
        modelId: z.string(),
        description: z.string().max(4096).nullable().exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
      }),
    )
    .output(DataBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelIdTrainings: t.procedure
    .input(
      z.object({
        modelId: z.string(),
        status: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    )
    .output(TrainingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModelsModelIdTrainings: t.procedure
    .input(
      z.object({
        modelId: z.string(),
        dataBundleIds: z
          .array(z.string().regex(/^las:model-data-bundle:[a-f0-9]{32}$/))
          .min(1)
          .exactOptional(),
        dataScientistAssistance: z.boolean().exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        instanceType: z.enum(['small-gpu', 'medium-gpu', 'large-gpu']).nullable().exactOptional(),
        metadata: z.object({}).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
        warmStartConfig: z
          .strictObject({ trainingId: z.string().regex(/^las:model-training:[a-f0-9]{32}$/) })
          .exactOptional(),
      }),
    )
    .output(TrainingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdTrainings: t.procedure
    .input(z.object({ modelId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdTrainingsTrainingId: t.procedure
    .input(z.object({ modelId: z.string(), trainingId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsModelIdTrainingsTrainingId: t.procedure
    .input(
      z.object({
        modelId: z.string(),
        trainingId: z.string(),
        deploymentEnvironmentId: z
          .string()
          .regex(
            /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
          )
          .nullable()
          .exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        metadata: z.object({}).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
        status: z.literal('cancelled').exactOptional(),
      }),
    )
    .output(TrainingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
