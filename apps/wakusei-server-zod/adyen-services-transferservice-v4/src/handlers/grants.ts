import { os } from '@orpc/server'
import * as z from 'zod'
import { CapitalGrantInfoSchema, CapitalGrantSchema, CapitalGrantsSchema } from '../components'

export const getGrants = os
  .route({
    method: 'GET',
    path: '/grants',
    tags: ['Capital'],
    summary: 'Get a capital account',
    description: 'Returns a list of grants with status and outstanding balances.',
    deprecated: true,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(z.object({ counterpartyAccountHolderId: z.string().exactOptional() }))
  .output(CapitalGrantsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGrants = os
  .route({
    method: 'POST',
    path: '/grants',
    tags: ['Capital'],
    summary: 'Request a grant payout',
    description: 'Requests the payout of the selected grant offer.',
    deprecated: true,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CapitalGrantInfoSchema)
  .output(CapitalGrantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGrantsId = os
  .route({
    method: 'GET',
    path: '/grants/{id}',
    tags: ['Capital'],
    summary: 'Get grant reference details',
    description: 'Returns the details of a capital account specified in the path.',
    deprecated: true,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(z.object({ id: z.string() }))
  .output(CapitalGrantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
