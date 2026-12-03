import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      channel: v.string(),
      message: v.optional(v.string()),
      base64_message: v.optional(v.string()),
    }),
  )
  .output(v.any())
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
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
