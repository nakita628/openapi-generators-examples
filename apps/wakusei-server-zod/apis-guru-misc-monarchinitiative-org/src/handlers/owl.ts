import { os } from '@orpc/server'
import * as z from 'zod'
import { AssociationSchema } from '../components'

export const getOwlOntologyDlqueryQuery = os
  .route({
    method: 'GET',
    path: '/owl/ontology/dlquery/{query}',
    tags: ['owl/ontology'],
    summary: 'Placeholder - use OWLery for now',
    successDescription: 'Success',
  })
  .input(z.object({ query: z.string() }))
  .output(z.array(AssociationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOwlOntologySparqlQuery = os
  .route({
    method: 'GET',
    path: '/owl/ontology/sparql/{query}',
    tags: ['owl/ontology'],
    summary: 'Placeholder - use direct SPARQL endpoint for now',
    successDescription: 'Success',
  })
  .input(z.object({ query: z.string() }))
  .output(z.array(AssociationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
