import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFeatureCategories = os
  .route({
    method: 'GET',
    path: '/featureCategories',
    tags: ['feature taxonomy'],
    summary: 'Get all feature categories',
    description:
      'Gets a list of all feature categories used by the BC Geographical Names Information System (BCGNIS).  Note: there are three levels of classification in the BCGNIS feature taxonomy: classes, categories and types.  A type is a subset of a category, and a category is a subset of a class.',
    successDescription: 'A list of feature categories',
  })
  .input(v.object({ outputFormat: v.optional(v.picklist(['json', 'xml']), 'json') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
