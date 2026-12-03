import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeProjectResultSchema } from '../components'

export const getProjectProjectId = os
  .route({
    method: 'GET',
    path: '/project#projectId',
    description: ' Gets details about a project in AWS Mobile Hub. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      projectId: z.string().meta({ description: ' Unique project identifier. ' }),
      syncFromResources: z.stringbool().exactOptional(),
    }),
  )
  .output(DescribeProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
