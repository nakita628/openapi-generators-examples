import { os } from '@orpc/server'
import * as z from 'zod'
import { SlackMessageRequestSchema } from '../components'

export const getSlack = os
  .route({
    method: 'GET',
    path: '/slack',
    tags: ['slack'],
    summary: 'Slack Get',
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

export const postSlack = os
  .route({
    method: 'POST',
    path: '/slack',
    tags: ['slack'],
    summary: 'Slack Post',
    successDescription: 'Successful Response',
  })
  .input(SlackMessageRequestSchema)
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
