import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DataBundleSchema,
  DataBundlesSchema,
  ModelSchema,
  ModelsSchema,
  PostModelsSchema,
  TrainingSchema,
  TrainingsSchema,
} from '../components'

export const getModels = os
  .route({ method: 'GET', path: '/models', successDescription: '200 response' })
  .input(
    z.object({
      owner: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z.string().exactOptional(),
    }),
  )
  .output(ModelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModels = os
  .route({ method: 'POST', path: '/models', successDescription: '200 response' })
  .input(PostModelsSchema)
  .output(ModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModelsModelId = os
  .route({ method: 'GET', path: '/models/{modelId}', successDescription: '200 response' })
  .input(z.object({ modelId: z.string() }))
  .output(ModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModelsModelId = os
  .route({ method: 'DELETE', path: '/models/{modelId}', successDescription: '200 response' })
  .input(z.object({ modelId: z.string() }))
  .output(ModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchModelsModelId = os
  .route({ method: 'PATCH', path: '/models/{modelId}', successDescription: '200 response' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModelsModelIdDataBundles = os
  .route({
    method: 'GET',
    path: '/models/{modelId}/dataBundles',
    successDescription: '200 response',
  })
  .input(
    z.object({
      modelId: z.string(),
      status: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z.string().exactOptional(),
    }),
  )
  .output(DataBundlesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModelsModelIdDataBundles = os
  .route({
    method: 'POST',
    path: '/models/{modelId}/dataBundles',
    successDescription: '200 response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModelsModelIdDataBundlesDataBundleId = os
  .route({
    method: 'DELETE',
    path: '/models/{modelId}/dataBundles/{dataBundleId}',
    successDescription: '200 response',
  })
  .input(z.object({ dataBundleId: z.string(), modelId: z.string() }))
  .output(DataBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchModelsModelIdDataBundlesDataBundleId = os
  .route({
    method: 'PATCH',
    path: '/models/{modelId}/dataBundles/{dataBundleId}',
    successDescription: '200 response',
  })
  .input(
    z.object({
      dataBundleId: z.string(),
      modelId: z.string(),
      description: z.string().max(4096).nullable().exactOptional(),
      name: z.string().max(4096).nullable().exactOptional(),
    }),
  )
  .output(DataBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModelsModelIdTrainings = os
  .route({ method: 'GET', path: '/models/{modelId}/trainings', successDescription: '200 response' })
  .input(
    z.object({
      modelId: z.string(),
      status: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z.string().exactOptional(),
    }),
  )
  .output(TrainingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModelsModelIdTrainings = os
  .route({
    method: 'POST',
    path: '/models/{modelId}/trainings',
    successDescription: '200 response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchModelsModelIdTrainingsTrainingId = os
  .route({
    method: 'PATCH',
    path: '/models/{modelId}/trainings/{trainingId}',
    successDescription: '200 response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
