import { os } from '@orpc/server'
import { type } from 'arktype'
import { MediaSyncBodySchema } from '../components'

export const postMediaSync = os
  .route({
    method: 'POST',
    path: '/media/sync',
    tags: ['App'],
    summary: 'Start media sync job',
    description:
      '**Access:** Admin role required.\n\nStart an asynchronous media sync job to find and (optionally) remove orphaned media files.\n    Returns 202 with job details when queued, or 409 if a job is already running.',
    successDescription: 'Successful Response',
  })
  .input(MediaSyncBodySchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaSyncCurrent = os
  .route({
    method: 'GET',
    path: '/media/sync/current',
    tags: ['App'],
    summary: 'Get current media sync job',
    description:
      '**Access:** Admin role required.\n\nRetrieve the current running media sync job, if any. Returns the job details\n    or null when no job is active.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaSyncStatusJobId = os
  .route({
    method: 'GET',
    path: '/media/sync/status/{job_id}',
    tags: ['App'],
    summary: 'Get media sync job status',
    description:
      '**Access:** Admin role required.\n\nGet status and results for the specified media sync job id. Returns 200 with\n    job details including results, or 404 if the job is not found.',
    successDescription: 'Successful Response',
  })
  .input(type({ job_id: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
