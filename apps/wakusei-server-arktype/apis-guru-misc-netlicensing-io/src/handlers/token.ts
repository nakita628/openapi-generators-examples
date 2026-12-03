import { os } from '@orpc/server'
import { type } from 'arktype'
import { NetlicensingSchema } from '../components'

export const getToken = os
  .route({
    method: 'GET',
    path: '/token',
    tags: ['Token'],
    summary: 'List Tokens',
    description: 'Return a list of all tokens for the current Vendor',
    successDescription: 'Successful request',
  })
  .output(type(NetlicensingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postToken = os
  .route({
    method: 'POST',
    path: '/token',
    tags: ['Token'],
    summary: 'Create token',
    description: "Create token by 'tokenType' and additional token parameters",
    successDescription: 'Successful request',
  })
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokenTokenNumber = os
  .route({
    method: 'GET',
    path: '/token/{tokenNumber}',
    tags: ['Token'],
    summary: 'Get token',
    description: "Return a token by 'tokenNumber'",
    successDescription: 'Successful request',
  })
  .input(type({ tokenNumber: type('string') }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTokenTokenNumber = os
  .route({
    method: 'DELETE',
    path: '/token/{tokenNumber}',
    tags: ['Token'],
    summary: 'Delete token',
    description: "Delete a token by 'number'",
    successDescription: 'Successful request',
  })
  .input(type({ tokenNumber: type('string') }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
