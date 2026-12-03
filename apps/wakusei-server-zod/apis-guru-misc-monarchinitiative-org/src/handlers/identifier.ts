import { os } from '@orpc/server'
import * as z from 'zod'
import { AssociationSchema } from '../components'

export const getIdentifierMapperSourceTarget = os
  .route({
    method: 'GET',
    path: '/identifier/mapper/{source}/{target}/',
    tags: ['identifier/mapper'],
    summary: 'TODO maps a list of identifiers from a source to a target',
    successDescription: 'Success',
  })
  .input(z.object({ source: z.string(), target: z.string() }))
  .output(z.array(AssociationSchema))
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
  .input(z.object({ uri: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentifierPrefixesExpandId = os
  .route({
    method: 'GET',
    path: '/identifier/prefixes/expand/{id}',
    tags: ['identifier/prefixes'],
    summary: 'Returns expanded URI',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
