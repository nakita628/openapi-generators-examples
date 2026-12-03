import { os } from '@orpc/server'
import { type } from 'arktype'
import { AssociationResultsSchema } from '../components'

export const getRelationUsage = os
  .route({
    method: 'GET',
    path: '/relation/usage/',
    tags: ['relation/usage'],
    summary: 'All relations used plus count of associations',
    successDescription: 'Success',
  })
  .input(type({ 'subject_taxon?': type('string'), 'evidence?': type('string') }))
  .output(type(AssociationResultsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRelationUsageBetweenSubjectCategoryObjectCategory = os
  .route({
    method: 'GET',
    path: '/relation/usage/between/{subject_category}/{object_category}',
    tags: ['relation/usage'],
    summary: 'All relations used plus count of associations',
    successDescription: 'Success',
  })
  .input(
    type({
      subject_category: type('string'),
      object_category: type('string'),
      'subject_taxon?': type('string'),
      'evidence?': type('string'),
    }),
  )
  .output(type(AssociationResultsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRelationUsagePivot = os
  .route({
    method: 'GET',
    path: '/relation/usage/pivot',
    tags: ['relation/usage'],
    summary: 'Relation usage count for all subj x obj category combinations',
    successDescription: 'Success',
  })
  .input(type({ 'subject_taxon?': type('string'), 'evidence?': type('string') }))
  .output(type(AssociationResultsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRelationUsagePivotLabel = os
  .route({
    method: 'GET',
    path: '/relation/usage/pivot/label',
    tags: ['relation/usage'],
    summary: 'Relation usage count for all subj x obj category combinations, showing label',
    successDescription: 'Success',
  })
  .input(type({ 'subject_taxon?': type('string'), 'evidence?': type('string') }))
  .output(type(AssociationResultsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
