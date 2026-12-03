import { os } from '@orpc/server'
import { SummarizedTaskViewSchema } from '../components'

export const postDumps = os
  .route({
    method: 'POST',
    path: '/dumps',
    tags: ['Dumps'],
    summary: 'Create a dump',
    description:
      'Triggers a dump creation process. Once the process is complete, a dump is created in the\n[dump directory](https://www.meilisearch.com/docs/learn/self_hosted/configure_meilisearch_at_launch#dump-directory).\nIf the dump directory does not exist yet, it will be created.',
    successStatus: 202,
    successDescription: 'Dump is being created',
  })
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
