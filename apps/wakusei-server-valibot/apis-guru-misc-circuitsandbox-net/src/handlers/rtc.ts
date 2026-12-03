import { os } from '@orpc/server'

export const getRtcSessions = os
  .route({
    method: 'GET',
    path: '/rtc/sessions',
    tags: ['RTC'],
    summary: 'Gets a list of active sessions',
    description: 'Gets a list of active RTCsessions\nOauthScopes: CALLS',
    successDescription: 'The list of active RTCsessions was returned',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
