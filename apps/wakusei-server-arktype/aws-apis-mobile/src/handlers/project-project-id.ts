import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeProjectResultSchema } from '../components'

export const getProjectProjectId = os
  .route({
    method: 'GET',
    path: '/project#projectId',
    description: ' Gets details about a project in AWS Mobile Hub. ',
    successDescription: 'Success',
  })
  .input(
    type({
      projectId: type('string').describe(' Unique project identifier. '),
      'syncFromResources?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DescribeProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
