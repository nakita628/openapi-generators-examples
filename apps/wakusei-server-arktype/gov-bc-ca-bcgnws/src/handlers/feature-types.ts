import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFeatureTypes = os
  .route({
    method: 'GET',
    path: '/featureTypes',
    tags: ['feature taxonomy'],
    summary: 'Get all feature types',
    description:
      'Gets a list of all feature types used by the BC Geographical Names Information System (BCGNIS).  Note: there are three levels of classification in the BCGNIS feature taxonomy: classes, categories and types.  A type is a subset of a category, and a category is a subset of a class.',
    successDescription: 'A list of feature types',
  })
  .input(type({ outputFormat: type("'json' | 'xml'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
