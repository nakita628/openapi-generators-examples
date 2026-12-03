import { os } from '@orpc/server'
import * as z from 'zod'
import { AssociationResultsSchema } from '../components'

export const getRelationUsage = os
  .route({
    method: 'GET',
    path: '/relation/usage/',
    tags: ['relation/usage'],
    summary: 'All relations used plus count of associations',
    successDescription: 'Success',
  })
  .input(
    z.object({ subject_taxon: z.string().exactOptional(), evidence: z.string().exactOptional() }),
  )
  .output(z.array(AssociationResultsSchema))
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
    z.object({
      subject_category: z.string(),
      object_category: z.string(),
      subject_taxon: z.string().exactOptional(),
      evidence: z.string().exactOptional(),
    }),
  )
  .output(z.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRelationUsagePivot = os
  .route({
    method: 'GET',
    path: '/relation/usage/pivot',
    tags: ['relation/usage'],
    summary: 'Relation usage count for all subj x obj category combinations',
    successDescription: 'Success',
  })
  .input(
    z.object({ subject_taxon: z.string().exactOptional(), evidence: z.string().exactOptional() }),
  )
  .output(z.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRelationUsagePivotLabel = os
  .route({
    method: 'GET',
    path: '/relation/usage/pivot/label',
    tags: ['relation/usage'],
    summary: 'Relation usage count for all subj x obj category combinations, showing label',
    successDescription: 'Success',
  })
  .input(
    z.object({ subject_taxon: z.string().exactOptional(), evidence: z.string().exactOptional() }),
  )
  .output(z.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
