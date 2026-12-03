import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssociationSchema } from '../components'

export const getIdentifierMapperSourceTarget = os
  .route({
    method: 'GET',
    path: '/identifier/mapper/{source}/{target}/',
    tags: ['identifier/mapper'],
    summary: 'TODO maps a list of identifiers from a source to a target',
    successDescription: 'Success',
  })
  .input(v.object({ source: v.string(), target: v.string() }))
  .output(v.array(AssociationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentifierPrefixes = os
  .route({
    method: 'GET',
    path: '/identifier/prefixes/',
    tags: ['identifier/prefixes'],
    summary: 'Returns list of prefixes',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentifierPrefixesContractUri = os
  .route({
    method: 'GET',
    path: '/identifier/prefixes/contract/{uri}',
    tags: ['identifier/prefixes'],
    summary: 'Returns contracted URI',
    successDescription: 'Success',
  })
  .input(v.object({ uri: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentifierPrefixesExpandId = os
  .route({
    method: 'GET',
    path: '/identifier/prefixes/expand/{id}',
    tags: ['identifier/prefixes'],
    summary: 'Returns expanded URI',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
