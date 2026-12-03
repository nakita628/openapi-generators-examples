import { os } from '@orpc/server'
import * as z from 'zod'
import { TokenSchema } from '../components'

export const postTokensCreateUsingTempToken = os
  .route({
    method: 'POST',
    path: '/tokens/create_using_temp_token',
    tags: ['tokens'],
    summary: 'Create using vault temp token',
    description:
      'Generate a token using the one time token created by payment gateways for any specific payment method.\n',
  })
  .output(
    z
      .object({ token: TokenSchema.meta({ description: 'Resource object representing token\n' }) })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTokensCreateForCard = os
  .route({
    method: 'POST',
    path: '/tokens/create_for_card',
    tags: ['tokens'],
    summary: 'Create a card payment method token',
    description: 'Generate a token that holds card related information.\n',
  })
  .output(
    z
      .object({ token: TokenSchema.meta({ description: 'Resource object representing token\n' }) })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensCbTokenId = os
  .route({
    method: 'GET',
    path: '/tokens/{cb-token-id}',
    tags: ['tokens'],
    summary: 'Retrieve a token',
    description: 'Retrieve a token using token ID.\n',
  })
  .input(z.object({ 'cb-token-id': z.string() }))
  .output(
    z
      .object({ token: TokenSchema.meta({ description: 'Resource object representing token\n' }) })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
