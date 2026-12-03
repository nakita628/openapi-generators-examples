import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetCallTokenRequestSchema,
  GetCallTokenResponseSchema,
  UserObjectRequestSchema,
} from '../components'

export const postCalls = os
  .route({
    method: 'POST',
    path: '/calls/',
    summary: 'Get Call Token ()',
    description: 'Retrieves the token to join a call',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(GetCallTokenRequestSchema)
  .output(GetCallTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallId = os
  .route({
    method: 'POST',
    path: '/calls/{call_id}',
    summary: 'Get Call Token (call_id)',
    description: 'Retrieves the token to join a call',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      call_id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(
        v.pipe(v.string(), v.description('**Server-side only**. User ID which server acts upon')),
      ),
    }),
  )
  .output(GetCallTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
