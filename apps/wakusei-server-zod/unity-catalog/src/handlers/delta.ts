import { os } from '@orpc/server'
import {
  DeltaCommitResponseSchema,
  DeltaCommitSchema,
  DeltaGetCommitsResponseSchema,
  DeltaGetCommitsSchema,
} from '../components'

export const getDeltaPreviewCommits = os
  .route({
    method: 'GET',
    path: '/delta/preview/commits',
    tags: ['DeltaCommits'],
    summary:
      'List unbackfilled Delta table commits.\nWARNING: This API is experimental and may change in future versions.\n',
    description:
      'List all the unbackfilled Delta commits that are currently being tracked by the UC coordinator.\nIf no commits are being tracked in the specific version range (from start_version to an optional end_version),\nit will return an empty list.\nWARNING: This API is experimental and may change in future versions.\n',
    successDescription: 'Successful response',
  })
  .input(DeltaGetCommitsSchema)
  .output(DeltaGetCommitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeltaPreviewCommits = os
  .route({
    method: 'POST',
    path: '/delta/preview/commits',
    tags: ['DeltaCommits'],
    summary:
      'Commit changes to a specified Delta table.\nThe server has a limit defined in config on how many unbackfilled commits it can hold.\nClients are expected to do active backfill of the commit after committing to UC. So in\nmost cases the number of unbackfilled commits should be close to zero or one. But if\nclients misbehave and unbackfilled commits accumulate beyond the limit, server will\nreject further commits until more backfill is done.\nReplaying an already-accepted commit (same version and file-name) is an idempotent no-op\nthat returns 200, so a client that lost the response can safely resend.\nWARNING: This API is experimental and may change in future versions.\n',
    successDescription: 'Successful response',
  })
  .input(DeltaCommitSchema)
  .output(DeltaCommitResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
