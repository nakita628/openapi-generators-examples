import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      call_id: z.string().meta({ writeOnly: true }),
      user: UserObjectRequestSchema.exactOptional(),
      user_id: z
        .string()
        .meta({ description: '**Server-side only**. User ID which server acts upon' })
        .exactOptional(),
    }),
  )
  .output(GetCallTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
