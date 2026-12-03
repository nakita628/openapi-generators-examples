import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApiArticlesMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/api/articles{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(v.object({ mediaTypeExtension: v.literal('.json') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBlogMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/api/blog{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(v.object({ mediaTypeExtension: v.literal('.json') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGlossaryMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/api/glossary{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(v.object({ mediaTypeExtension: v.literal('.json') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiQuestionsMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/api/questions{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(v.object({ mediaTypeExtension: v.literal('.json') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStatesMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/api/states{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(v.object({ mediaTypeExtension: v.literal('.json') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTopicsMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/api/topics{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(v.object({ mediaTypeExtension: v.literal('.json') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
