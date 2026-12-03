import { os } from '@orpc/server'
import { CheckPushRequestSchema, CheckPushResponseSchema } from '../components'

export const postCheckPush = os
  .route({
    method: 'POST',
    path: '/check_push',
    tags: ['Settings', 'Testing'],
    summary: 'Check push',
    description:
      'Sends a test message via push, this is a test endpoint to verify your push settings',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CheckPushRequestSchema)
  .output(CheckPushResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
