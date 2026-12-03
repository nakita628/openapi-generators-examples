import { os } from '@orpc/server'
import * as v from 'valibot'

export const getBridgeDownloadFile = os
  .route({
    method: 'GET',
    path: '/bridge.download.file',
    tags: ['cart'],
    description: 'Download bridge for store',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      whitelabel: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
