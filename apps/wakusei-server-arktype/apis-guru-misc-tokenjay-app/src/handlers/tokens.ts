import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTokensCheckTokenIdTokenName = os
  .route({
    method: 'GET',
    path: '/tokens/check/{tokenId}/{tokenName}',
    tags: ['tokenVerification'],
    summary: 'Check a token verification',
  })
  .input(type({ tokenId: type('string'), tokenName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensListBlocked = os
  .route({
    method: 'GET',
    path: '/tokens/listBlocked',
    tags: ['tokenVerification'],
    summary: 'Lists all blocked tokens',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensListGenuine = os
  .route({
    method: 'GET',
    path: '/tokens/listGenuine',
    tags: ['tokenVerification'],
    summary: 'Lists all genuine tokens known',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensPricesAll = os
  .route({
    method: 'GET',
    path: '/tokens/prices/all',
    tags: ['tokenPrices'],
    summary: 'Lists all token prices and available volume',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensPricesTokenId = os
  .route({
    method: 'GET',
    path: '/tokens/prices/{tokenId}',
    tags: ['tokenPrices'],
    summary: 'Lists price and available volume for a certain token',
  })
  .input(type({ tokenId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
