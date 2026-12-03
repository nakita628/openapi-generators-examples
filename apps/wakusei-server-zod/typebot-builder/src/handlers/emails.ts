import { os } from '@orpc/server'
import * as z from 'zod'

export const postEmailsUnsubscribe = os
  .route({
    method: 'POST',
    path: '/emails/unsubscribe',
    tags: ['Email'],
    summary: 'Unsubscribe email',
    successStatus: 202,
  })
  .input(
    z.object({
      email: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      token: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(z.object({ message: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailsUnsubscribeResubscribe = os
  .route({
    method: 'POST',
    path: '/emails/unsubscribe/resubscribe',
    tags: ['Email'],
    summary: 'Resubscribe email',
  })
  .input(
    z.object({
      email: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      token: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(
    z.object({
      status: z.enum(['resubscribed', 'already-subscribed', 'blocked', 'unknown', 'invalid']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
