import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({ 'owner?': type('string'), 'nextToken?': type('string'), 'maxResults?': type('string') }),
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
  .input(type({ modelId: type('string') }))
  .output(ModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModelsModelId = os
  .route({ method: 'DELETE', path: '/models/{modelId}', successDescription: '200 response' })
  .input(type({ modelId: type('string') }))
  .output(ModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchModelsModelId = os
  .route({ method: 'PATCH', path: '/models/{modelId}', successDescription: '200 response' })
  .input(
    type({
      modelId: type('string'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'fieldConfig?': type({
        '[string]': type(
          type({
            'description?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              ),
            ).or('null'),
            'enum?': type(
              type(
                type('string')
                  .and(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                  ),
              ).array(),
            )
              .and(type('1 <= unknown[] <= 500'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            'maxLength?': 'number.integer >= 1 & number.integer <= 512',
            type: "'amount' | 'date' | 'digits' | 'enum' | 'numeric' | 'string'",
          }),
        ).or(
          type({
            fields: type({
              '[string]': type({
                'description?': type(
                  type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                ).or('null'),
                'enum?': type(
                  type(
                    type('string')
                      .and(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                      ),
                  ).array(),
                )
                  .and(type('1 <= unknown[] <= 500'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                'maxLength?': 'number.integer >= 1 & number.integer <= 512',
                type: "'amount' | 'date' | 'digits' | 'enum' | 'numeric' | 'string'",
              }),
            }),
            type: "'lines'",
          }),
        ),
      }),
      'height?': type('number.integer >= 97 & number.integer <= 1921'),
      'metadata?': type({}),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'postprocessConfig?': type(type({ strategy: "'BEST_FIRST'", '+': 'reject' })).or(
        type({
          parameters: type({
            'collapse?': 'boolean',
            n: 'number.integer >= 1 & number.integer <= 3',
          }),
          strategy: "'BEST_N_PAGES'",
          '+': 'reject',
        }),
      ),
      'preprocessConfig?': type({
        autoRotate: 'boolean',
        imageQuality: "'LOW' | 'HIGH'",
        maxPages: 'number.integer >= 1 & number.integer <= 3',
        '+': 'reject',
      }),
      'trainingId?': type(type('string').and(/^las:model-training:[a-f0-9]{32}$/)).or('null'),
      'width?': type('number.integer >= 97 & number.integer <= 1921'),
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
    type({
      modelId: type('string'),
      'status?': type('string'),
      'nextToken?': type('string'),
      'maxResults?': type('string'),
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
    type({
      modelId: type('string'),
      'datasetIds?': type(type(type('string').and(/^las:dataset:[a-f0-9]{32}$/)).array()).and(
        type('unknown[] >= 1'),
      ),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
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
  .input(type({ dataBundleId: type('string'), modelId: type('string') }))
  .output(DataBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchModelsModelIdDataBundlesDataBundleId = os
  .route({
    method: 'PATCH',
    path: '/models/{modelId}/dataBundles/{dataBundleId}',
    successDescription: '200 response',
  })
  .input(
    type({
      dataBundleId: type('string'),
      modelId: type('string'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
    }),
  )
  .output(DataBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModelsModelIdTrainings = os
  .route({ method: 'GET', path: '/models/{modelId}/trainings', successDescription: '200 response' })
  .input(
    type({
      modelId: type('string'),
      'status?': type('string'),
      'nextToken?': type('string'),
      'maxResults?': type('string'),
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
    type({
      modelId: type('string'),
      'dataBundleIds?': type(
        type(type('string').and(/^las:model-data-bundle:[a-f0-9]{32}$/)).array(),
      ).and(type('unknown[] >= 1')),
      'dataScientistAssistance?': type('boolean'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'instanceType?': type("'small-gpu' | 'medium-gpu' | 'large-gpu' | null"),
      'metadata?': type({}),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'warmStartConfig?': type({
        trainingId: type('string').and(/^las:model-training:[a-f0-9]{32}$/),
        '+': 'reject',
      }),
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
    type({
      modelId: type('string'),
      trainingId: type('string'),
      'deploymentEnvironmentId?': type(
        type('string').and(
          /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
        ),
      ).or('null'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'metadata?': type({}),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'status?': type("'cancelled'"),
    }),
  )
  .output(TrainingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
