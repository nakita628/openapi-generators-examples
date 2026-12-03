import { os } from '@orpc/server'
import { ScheduleRunRequestSchema, ScheduleRunResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ScheduleRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ScheduleRun',
    description: 'Schedules a run.',
    successDescription: 'Success',
  })
  .input(ScheduleRunRequestSchema)
  .output(ScheduleRunResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
