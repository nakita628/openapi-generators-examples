import { os } from '@orpc/server'
import * as v from 'valibot'

export const getJobs = os
  .route({
    method: 'GET',
    path: '/jobs',
    tags: ['Jobs'],
    summary: 'List jobs',
    description: 'List all the available jobs',
  })
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.any(),
      v.description(
        'JSON array containing either the jobs identifiers, or detailed information about the reported jobs (if `expand` argument is provided)',
      ),
      v.metadata({
        examples: [
          [
            '088d9652-7ca3-4dfc-ba70-8da881f13e7e',
            '1461a56a-f046-47c3-bf2c-ad891dff319a',
            '4e22e7a9-467f-4957-8ab5-4a86834e66e6',
            '...',
          ],
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsId = os
  .route({
    method: 'GET',
    path: '/jobs/{id}',
    tags: ['Jobs'],
    summary: 'Get job',
    description:
      'Retrieve detailed information about the job whose identifier is provided in the URL: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.any(),
      v.description('JSON object detailing the job'),
      v.metadata({
        examples: [
          {
            CompletionTime: '20201227T161842.520129',
            Content: {
              ArchiveSizeMB: 22,
              Description: 'REST API',
              InstancesCount: 232,
              UncompressedSizeMB: 64,
            },
            CreationTime: '20201227T161836.428311',
            EffectiveRuntime: 6.081,
            ErrorCode: 0,
            ErrorDescription: 'Success',
            ID: '645ecb02-7c0e-4465-b767-df873222dcfb',
            Priority: 0,
            Progress: 100,
            State: 'Success',
            Timestamp: '20201228T160340.253201',
            Type: 'Media',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsIdCancel = os
  .route({
    method: 'POST',
    path: '/jobs/{id}/cancel',
    tags: ['Jobs'],
    summary: 'Cancel job',
    description:
      'Cancel the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
  })
  .input(v.object({ id: v.string() }))
  .output(v.pipe(v.any(), v.description('Empty JSON object in the case of a success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsIdPause = os
  .route({
    method: 'POST',
    path: '/jobs/{id}/pause',
    tags: ['Jobs'],
    summary: 'Pause job',
    description:
      'Pause the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
  })
  .input(v.object({ id: v.string() }))
  .output(v.pipe(v.any(), v.description('Empty JSON object in the case of a success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsIdResubmit = os
  .route({
    method: 'POST',
    path: '/jobs/{id}/resubmit',
    tags: ['Jobs'],
    summary: 'Resubmit job',
    description:
      'Resubmit the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
  })
  .input(v.object({ id: v.string() }))
  .output(v.pipe(v.any(), v.description('Empty JSON object in the case of a success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsIdResume = os
  .route({
    method: 'POST',
    path: '/jobs/{id}/resume',
    tags: ['Jobs'],
    summary: 'Resume job',
    description:
      'Resume the job whose identifier is provided in the URL. Check out the Orthanc Book for more information about the state machine applicable to jobs: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
  })
  .input(v.object({ id: v.string() }))
  .output(v.pipe(v.any(), v.description('Empty JSON object in the case of a success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsIdKey = os
  .route({
    method: 'GET',
    path: '/jobs/{id}/{key}',
    tags: ['Jobs'],
    summary: 'Get job output',
    description:
      'Retrieve some output produced by a job. As of Orthanc 1.8.2, only the jobs that generate a DICOMDIR media or a ZIP archive provide such an output (with `key` equals to `archive`).',
  })
  .input(v.object({ id: v.string(), key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
