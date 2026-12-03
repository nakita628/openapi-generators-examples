import { os } from '@orpc/server'
import * as v from 'valibot'

export const postEmailsUnsubscribe = os
  .route({
    method: 'POST',
    path: '/emails/unsubscribe',
    tags: ['Email'],
    summary: 'Unsubscribe email',
    successStatus: 202,
  })
  .input(
    v.object({
      email: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      token: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(v.object({ message: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailsUnsubscribeResubscribe = os
  .route({
    method: 'POST',
    path: '/emails/unsubscribe/resubscribe',
    tags: ['Email'],
    summary: 'Resubscribe email',
  })
  .input(
    v.object({
      email: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      token: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      status: v.picklist(['resubscribed', 'already-subscribed', 'blocked', 'unknown', 'invalid']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
