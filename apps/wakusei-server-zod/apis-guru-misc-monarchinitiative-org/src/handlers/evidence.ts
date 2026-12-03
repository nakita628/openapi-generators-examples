import { os } from '@orpc/server'
import * as z from 'zod'
import { AssociationResultsSchema, GraphSchema } from '../components'

export const getEvidenceGraphId = os
  .route({
    method: 'GET',
    path: '/evidence/graph/{id}',
    tags: ['evidence/graph'],
    summary: 'Returns evidence graph object for a given association',
    description: 'Note that every association is assumed to have a unique ID',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(GraphSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvidenceGraphIdTable = os
  .route({
    method: 'GET',
    path: '/evidence/graph/{id}/table',
    tags: ['evidence/graph'],
    summary: 'Returns evidence as a association_results object given an association',
    description: 'Note that every association is assumed to have a unique ID',
    successDescription: 'Success',
  })
  .input(
    z.object({ id: z.string(), is_publication: z.stringbool().default(false).exactOptional() }),
  )
  .output(z.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
