import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOntologyOntAccId = os
  .route({
    method: 'GET',
    path: '/ontology/ont/{accId}',
    tags: ['Ontology'],
    summary: 'Returns child and parent terms for Accession ID',
  })
  .input(type({ accId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOntologyTermAccId1AccId2 = os
  .route({
    method: 'GET',
    path: '/ontology/term/{accId1}/{accId2}',
    tags: ['Ontology'],
    summary: 'Returns true or false for terms',
  })
  .input(type({ accId1: type('string'), accId2: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOntologyTermAccId = os
  .route({
    method: 'GET',
    path: '/ontology/term/{accId}',
    tags: ['Ontology'],
    summary: 'Returns term for Accession ID',
  })
  .input(type({ accId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
