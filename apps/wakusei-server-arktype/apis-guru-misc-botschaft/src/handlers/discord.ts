import { os } from '@orpc/server'
import { type } from 'arktype'
import { DiscordMessageRequestSchema } from '../components'

export const getDiscord = os
  .route({
    method: 'GET',
    path: '/discord',
    tags: ['discord'],
    summary: 'Discord Get',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      channel: type('string'),
      'message?': type('string'),
      'base64_message?': type('string'),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDiscord = os
  .route({
    method: 'POST',
    path: '/discord',
    tags: ['discord'],
    summary: 'Discord Post',
    successDescription: 'Successful Response',
  })
  .input(DiscordMessageRequestSchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
