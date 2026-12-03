import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPathwaysDiagramsSearchSearchString = os
  .route({
    method: 'GET',
    path: '/pathways/diagrams/search/{searchString}',
    tags: ['Pathway'],
    summary: 'Return a list of pathways based on search term',
  })
  .input(type({ searchString: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPathwaysDiagramsForCategoryCategory = os
  .route({
    method: 'GET',
    path: '/pathways/diagramsForCategory/{category}',
    tags: ['Pathway'],
    summary: 'Return a list of pathways based on category provided',
  })
  .input(type({ category: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
