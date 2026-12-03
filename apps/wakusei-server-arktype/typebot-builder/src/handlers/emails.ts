import { os } from '@orpc/server'
import { type } from 'arktype'

export const postEmailsUnsubscribe = os
  .route({
    method: 'POST',
    path: '/emails/unsubscribe',
    tags: ['Email'],
    summary: 'Unsubscribe email',
    successStatus: 202,
  })
  .input(
    type({
      'email?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'token?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(type({ message: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailsUnsubscribeResubscribe = os
  .route({
    method: 'POST',
    path: '/emails/unsubscribe/resubscribe',
    tags: ['Email'],
    summary: 'Resubscribe email',
  })
  .input(
    type({
      'email?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'token?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .output(
    type({ status: "'resubscribed' | 'already-subscribed' | 'blocked' | 'unknown' | 'invalid'" }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
