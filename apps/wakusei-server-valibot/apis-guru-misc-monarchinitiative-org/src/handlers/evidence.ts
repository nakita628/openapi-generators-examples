import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.string() }))
  .output(v.array(GraphSchema))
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
    v.object({
      id: v.string(),
      is_publication: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
