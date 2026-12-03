import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      jobId: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ProvisioningJobInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
