import { os } from '@orpc/server'
import * as v from 'valibot'
import { AmazonResourceNameSchema, ListUniqueProblemsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListUniqueProblems = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListUniqueProblems',
    description:
      '<p>Gets information about unique problems, such as exceptions or crashes.</p> <p>Unique problems are defined as a single instance of an error across a run, job, or suite. For example, if a call in your application consistently raises an exception (<code>OutOfBoundsException in MyActivity.java:386</code>), <code>ListUniqueProblems</code> returns a single entry instead of many individual entries for that exception.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description("The unique problems' ARNs.")),
      ]),
    }),
  )
  .output(ListUniqueProblemsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
