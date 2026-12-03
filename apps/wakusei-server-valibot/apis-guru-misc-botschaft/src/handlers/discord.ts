import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      channel: v.string(),
      message: v.optional(v.string()),
      base64_message: v.optional(v.string()),
    }),
  )
  .output(v.any())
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
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
