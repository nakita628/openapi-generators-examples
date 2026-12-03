import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  NLSearchModelCreateSchemaSchema,
  NLSearchModelDeleteSchemaSchema,
  NLSearchModelSchemaSchema,
} from '../components'

export const getNlSearchModels = os
  .route({
    method: 'GET',
    path: '/nl_search_models',
    tags: ['nl_search_models'],
    summary: 'List all NL search models',
    description: 'Retrieve all NL search models.',
    successDescription: 'List of all NL search models',
  })
  .output(type(NLSearchModelSchemaSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNlSearchModels = os
  .route({
    method: 'POST',
    path: '/nl_search_models',
    tags: ['nl_search_models'],
    summary: 'Create a NL search model',
    description: 'Create a new NL search model.',
    successStatus: 201,
    successDescription: 'NL search model successfully created',
  })
  .input(NLSearchModelCreateSchemaSchema)
  .output(NLSearchModelSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNlSearchModelsModelId = os
  .route({
    method: 'GET',
    path: '/nl_search_models/{modelId}',
    tags: ['nl_search_models'],
    summary: 'Retrieve a NL search model',
    description: 'Retrieve a specific NL search model by its ID.',
    successDescription: 'NL search model fetched',
  })
  .input(type({ modelId: type('string') }))
  .output(NLSearchModelSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNlSearchModelsModelId = os
  .route({
    method: 'PUT',
    path: '/nl_search_models/{modelId}',
    tags: ['nl_search_models'],
    summary: 'Update a NL search model',
    description: 'Update an existing NL search model.',
    successDescription: 'NL search model successfully updated',
  })
  .input(type({ modelId: type('string') }))
  .output(NLSearchModelSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNlSearchModelsModelId = os
  .route({
    method: 'DELETE',
    path: '/nl_search_models/{modelId}',
    tags: ['nl_search_models'],
    summary: 'Delete a NL search model',
    description: 'Delete a specific NL search model by its ID.',
    successDescription: 'NL search model successfully deleted',
  })
  .input(type({ modelId: type('string') }))
  .output(NLSearchModelDeleteSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
