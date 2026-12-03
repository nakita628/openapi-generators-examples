import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      channel: z.string(),
      message: z.string().exactOptional(),
      base64_message: z.string().exactOptional(),
    }),
  )
  .output(z.any())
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
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
