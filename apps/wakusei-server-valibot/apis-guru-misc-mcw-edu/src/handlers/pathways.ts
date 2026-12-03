import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPathwaysDiagramsSearchSearchString = os
  .route({
    method: 'GET',
    path: '/pathways/diagrams/search/{searchString}',
    tags: ['Pathway'],
    summary: 'Return a list of pathways based on search term',
  })
  .input(v.object({ searchString: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPathwaysDiagramsForCategoryCategory = os
  .route({
    method: 'GET',
    path: '/pathways/diagramsForCategory/{category}',
    tags: ['Pathway'],
    summary: 'Return a list of pathways based on category provided',
  })
  .input(v.object({ category: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
