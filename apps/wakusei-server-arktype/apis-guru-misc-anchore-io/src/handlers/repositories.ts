import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      repository: type('string'),
      'autosubscribe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dryrun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(SubscriptionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
