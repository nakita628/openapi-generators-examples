import { os } from '@orpc/server'
import * as v from 'valibot'
import { SubscriptionListSchema } from '../components'

export const postRepositories = os
  .route({
    method: 'POST',
    path: '/repositories',
    tags: ['Repository Credentials'],
    summary: 'Add repository to watch',
    successDescription: 'Repository and discovered tags added',
  })
  .input(
    v.object({
      repository: v.string(),
      autosubscribe: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      dryrun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(SubscriptionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
