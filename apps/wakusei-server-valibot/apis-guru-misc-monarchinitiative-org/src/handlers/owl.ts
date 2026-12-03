import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssociationSchema } from '../components'

export const getOwlOntologyDlqueryQuery = os
  .route({
    method: 'GET',
    path: '/owl/ontology/dlquery/{query}',
    tags: ['owl/ontology'],
    summary: 'Placeholder - use OWLery for now',
    successDescription: 'Success',
  })
  .input(v.object({ query: v.string() }))
  .output(v.array(AssociationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOwlOntologySparqlQuery = os
  .route({
    method: 'GET',
    path: '/owl/ontology/sparql/{query}',
    tags: ['owl/ontology'],
    summary: 'Placeholder - use direct SPARQL endpoint for now',
    successDescription: 'Success',
  })
  .input(v.object({ query: v.string() }))
  .output(v.array(AssociationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
