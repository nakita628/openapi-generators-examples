import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssociationResultsSchema } from '../components'

export const getRelationUsage = os
  .route({
    method: 'GET',
    path: '/relation/usage/',
    tags: ['relation/usage'],
    summary: 'All relations used plus count of associations',
    successDescription: 'Success',
  })
  .input(v.object({ subject_taxon: v.optional(v.string()), evidence: v.optional(v.string()) }))
  .output(v.array(AssociationResultsSchema))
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
    v.object({
      subject_category: v.string(),
      object_category: v.string(),
      subject_taxon: v.optional(v.string()),
      evidence: v.optional(v.string()),
    }),
  )
  .output(v.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRelationUsagePivot = os
  .route({
    method: 'GET',
    path: '/relation/usage/pivot',
    tags: ['relation/usage'],
    summary: 'Relation usage count for all subj x obj category combinations',
    successDescription: 'Success',
  })
  .input(v.object({ subject_taxon: v.optional(v.string()), evidence: v.optional(v.string()) }))
  .output(v.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRelationUsagePivotLabel = os
  .route({
    method: 'GET',
    path: '/relation/usage/pivot/label',
    tags: ['relation/usage'],
    summary: 'Relation usage count for all subj x obj category combinations, showing label',
    successDescription: 'Success',
  })
  .input(v.object({ subject_taxon: v.optional(v.string()), evidence: v.optional(v.string()) }))
  .output(v.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
