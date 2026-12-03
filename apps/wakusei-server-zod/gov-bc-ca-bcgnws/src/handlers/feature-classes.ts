import { os } from '@orpc/server'
import * as z from 'zod'

export const getFeatureClasses = os
  .route({
    method: 'GET',
    path: '/featureClasses',
    tags: ['feature taxonomy'],
    summary: 'Get all feature classes',
    description:
      'Gets a list of all feature classes used by the BC Geographical Names Information System (BCGNIS).  Note: there are three levels of classification in the BCGNIS feature taxonomy: classes, categories and types.  A type is a subset of a category, and a category is a subset of a class.',
    successDescription: 'A list of feature classes',
  })
  .input(z.object({ outputFormat: z.enum(['json', 'xml']).default('json') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
