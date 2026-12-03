import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      repository: z.string(),
      autosubscribe: z.stringbool().exactOptional(),
      dryrun: z.stringbool().exactOptional(),
    }),
  )
  .output(SubscriptionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
