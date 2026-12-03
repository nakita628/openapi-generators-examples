import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBridgeDownloadFile = os
  .route({
    method: 'GET',
    path: '/bridge.download.file',
    tags: ['cart'],
    description: 'Download bridge for store',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'whitelabel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
