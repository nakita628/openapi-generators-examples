import { os } from '@orpc/server'
import { type } from 'arktype'
import { CronJobRunSchema } from '../components'

export const postCronJobsCronJobIdRuns = os
  .route({
    method: 'POST',
    path: '/cron-jobs/{cronJobId}/runs',
    tags: ['Services - Cron Jobs'],
    summary: 'Trigger cron job run',
    description: 'Trigger a run for a cron job and cancel any active runs.',
  })
  .input(type({ cronJobId: type('string') }))
  .output(CronJobRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCronJobsCronJobIdRuns = os
  .route({
    method: 'DELETE',
    path: '/cron-jobs/{cronJobId}/runs',
    tags: ['Services - Cron Jobs'],
    summary: 'Cancel running cron job',
    description: 'Cancel a currently running cron job.',
    successStatus: 204,
    successDescription: 'Canceled',
  })
  .input(type({ cronJobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
