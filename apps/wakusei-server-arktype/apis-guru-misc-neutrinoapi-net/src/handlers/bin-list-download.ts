import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBinListDownload = os
  .route({
    method: 'GET',
    path: '/bin-list-download',
    tags: ['E-commerce'],
    summary: 'BIN List Download',
    description: 'Download our entire BIN database for direct use on your own systems',
  })
  .input(
    type({
      'include-iso3?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include-8digit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
