import { os } from '@orpc/server'
import { type } from 'arktype'

export const getJobs = os
  .route({
    method: 'GET',
    path: '/jobs',
    tags: ['Jobs'],
    summary: 'List jobs',
    description: 'List all the available jobs',
  })
  .input(type({ 'expand?': type('string') }))
  .output(
    type('unknown').describe(
      'JSON array containing either the jobs identifiers, or detailed information about the reported jobs (if `expand` argument is provided)',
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
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('JSON object detailing the job'))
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
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('Empty JSON object in the case of a success'))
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
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('Empty JSON object in the case of a success'))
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
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('Empty JSON object in the case of a success'))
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
  .input(type({ id: type('string') }))
  .output(type('unknown').describe('Empty JSON object in the case of a success'))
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
  .input(type({ id: type('string'), key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
