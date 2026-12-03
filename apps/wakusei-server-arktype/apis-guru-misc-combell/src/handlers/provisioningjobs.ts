import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ jobId: type('string'), job_id: type('string.uuid') }))
  .output(ProvisioningJobInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
