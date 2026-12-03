import { os } from '@orpc/server'
import { GetJobBookmarkRequestSchema, GetJobBookmarkResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetJobBookmark = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetJobBookmark',
    description:
      '<p>Returns information on a job bookmark entry.</p> <p>For more information about enabling and using job bookmarks, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html">Tracking processed data using job bookmarks</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html">Job parameters used by Glue</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-jobs-job.html#aws-glue-api-jobs-job-Job">Job structure</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(GetJobBookmarkRequestSchema)
  .output(GetJobBookmarkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
