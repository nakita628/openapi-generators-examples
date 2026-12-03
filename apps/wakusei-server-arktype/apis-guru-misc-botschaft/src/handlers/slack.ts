import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      channel: type('string'),
      'message?': type('string'),
      'base64_message?': type('string'),
    }),
  )
  .output(type('unknown'))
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
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
