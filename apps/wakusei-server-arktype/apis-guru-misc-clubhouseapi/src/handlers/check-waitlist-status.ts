import { os } from '@orpc/server'

export const postCheckWaitlistStatus = os
  .route({
    method: 'POST',
    path: '/check_waitlist_status',
    summary: 'checks waitlist status.',
    successDescription: 'got waitlist status',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
