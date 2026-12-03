import { os } from '@orpc/server'
import * as v from 'valibot'

export const getEsBlogPageNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/es/blog/{pageName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEsGlossaryPageNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/es/glossary/{pageName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEsQuestionPageNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/es/question/{pageName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEsPageNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/es/{pageName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEsStateNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/es/{stateName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(v.object({ mediaTypeExtension: v.literal('.json'), stateName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
