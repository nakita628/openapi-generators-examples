import { os } from '@orpc/server'
import { type } from 'arktype'
import { AssociationSchema } from '../components'

export const getIdentifierMapperSourceTarget = os
  .route({
    method: 'GET',
    path: '/identifier/mapper/{source}/{target}/',
    tags: ['identifier/mapper'],
    summary: 'TODO maps a list of identifiers from a source to a target',
    successDescription: 'Success',
  })
  .input(type({ source: type('string'), target: type('string') }))
  .output(type(AssociationSchema).array())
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
  .input(type({ uri: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentifierPrefixesExpandId = os
  .route({
    method: 'GET',
    path: '/identifier/prefixes/expand/{id}',
    tags: ['identifier/prefixes'],
    summary: 'Returns expanded URI',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
