import { os } from '@orpc/server'
import * as z from 'zod'
import { ProvisioningJobInfoSchema } from '../components'

export const getProvisioningjobsJobId = os
  .route({
    method: 'GET',
    path: '/provisioningjobs/{jobId}',
    tags: ['Provisioning jobs'],
    summary: 'Detail of a provisioning job',
    description:
      'Provisioning failures may occur. Contact support in the event of a failure or wait for error resolution.<br />\r\nDo NOT retry provisioning until the job reports finished or cancelled.',
    successDescription: 'Success',
  })
  .input(z.object({ jobId: z.string(), job_id: z.uuid() }))
  .output(ProvisioningJobInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
