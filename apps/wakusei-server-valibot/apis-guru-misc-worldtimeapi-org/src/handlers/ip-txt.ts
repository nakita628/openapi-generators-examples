import { os } from '@orpc/server'

export const getIpTxt = os
  .route({
    method: 'GET',
    path: '/ip.txt',
    summary:
      'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
    successDescription: 'the current time for the timezone requested in plain text',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
