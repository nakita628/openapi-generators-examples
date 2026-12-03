import { os } from '@orpc/server'
import * as z from 'zod'

export const getPathwaysDiagramsSearchSearchString = os
  .route({
    method: 'GET',
    path: '/pathways/diagrams/search/{searchString}',
    tags: ['Pathway'],
    summary: 'Return a list of pathways based on search term',
  })
  .input(z.object({ searchString: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPathwaysDiagramsForCategoryCategory = os
  .route({
    method: 'GET',
    path: '/pathways/diagramsForCategory/{category}',
    tags: ['Pathway'],
    summary: 'Return a list of pathways based on category provided',
  })
  .input(z.object({ category: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
