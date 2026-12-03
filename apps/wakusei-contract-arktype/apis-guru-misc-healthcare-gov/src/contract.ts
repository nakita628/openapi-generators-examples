import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getApiArticlesMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/api/articles{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'") })),
  getApiBlogMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/api/blog{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'") })),
  getApiGlossaryMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/api/glossary{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'") })),
  getApiQuestionsMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/api/questions{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'") })),
  getApiStatesMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/api/states{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'") })),
  getApiTopicsMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/api/topics{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'") })),
  getBlogPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/blog/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'"), pageName: type('string') })),
  getEsBlogPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/es/blog/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'"), pageName: type('string') })),
  getEsGlossaryPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/es/glossary/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'"), pageName: type('string') })),
  getEsQuestionPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/es/question/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'"), pageName: type('string') })),
  getEsPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/es/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'"), pageName: type('string') })),
  getEsStateNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/es/{stateName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'"), stateName: type('string') })),
  getGlossaryPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/glossary/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'"), pageName: type('string') })),
  getQuestionPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/question/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'"), pageName: type('string') })),
  getPageNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/{pageName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'"), pageName: type('string') })),
  getStateNameMediaTypeExtension: oc
    .route({
      method: 'GET',
      path: '/{stateName}{mediaTypeExtension}',
      description: 'Returns pages content.',
    })
    .input(type({ mediaTypeExtension: type("'.json'"), stateName: type('string') })),
}
