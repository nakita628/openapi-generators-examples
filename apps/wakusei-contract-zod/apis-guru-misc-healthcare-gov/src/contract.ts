import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getApiArticlesMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/api/articles{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json') })),
  getApiBlogMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/api/blog{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json') })),
  getApiGlossaryMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/api/glossary{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json') })),
  getApiQuestionsMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/api/questions{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json') })),
  getApiStatesMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/api/states{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json') })),
  getApiTopicsMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/api/topics{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json') })),
  getBlogPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/blog/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
  getEsBlogPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/es/blog/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
  getEsGlossaryPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/es/glossary/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
  getEsQuestionPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/es/question/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
  getEsPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/es/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
  getEsStateNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/es/{stateName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json'), stateName: z.string() })),
  getGlossaryPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/glossary/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
  getQuestionPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/question/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
  getPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
  getStateNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/{stateName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(z.object({ mediaTypeExtension: z.literal('.json'), stateName: z.string() })),
}
