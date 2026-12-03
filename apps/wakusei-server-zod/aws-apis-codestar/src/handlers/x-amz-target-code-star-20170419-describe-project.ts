import { os } from '@orpc/server'
import { DescribeProjectRequestSchema, DescribeProjectResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419DescribeProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.DescribeProject',
    description: 'Describes a project and its resources.',
    successDescription: 'Success',
  })
  .input(DescribeProjectRequestSchema)
  .output(DescribeProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
