import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeProjectResultSchema } from '../components'

export const getProjectProjectId = os
  .route({
    method: 'GET',
    path: '/project#projectId',
    description: ' Gets details about a project in AWS Mobile Hub. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')),
      syncFromResources: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(DescribeProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
