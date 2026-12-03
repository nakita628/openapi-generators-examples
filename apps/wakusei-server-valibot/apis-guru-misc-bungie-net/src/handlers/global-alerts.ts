import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGlobalAlerts = os
  .route({
    method: 'GET',
    path: '/GlobalAlerts/',
    tags: [''],
    description:
      'Gets any active global alert for display in the forum banners, help pages, etc. Usually used for DOC alerts.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    v.object({
      includestreaming: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
