import { os } from '@orpc/server'
import { DescribeRecommenderRequestSchema, DescribeRecommenderResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeRecommender = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeRecommender',
    description:
      '<p>Describes the given recommender, including its status.</p> <p>A recommender can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>STOP PENDING &gt; STOP IN_PROGRESS &gt; INACTIVE &gt; START PENDING &gt; START IN_PROGRESS &gt; ACTIVE</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul> <p>When the <code>status</code> is <code>CREATE FAILED</code>, the response includes the <code>failureReason</code> key, which describes why.</p> <p>The <code>modelMetrics</code> key is null when the recommender is being created or deleted.</p> <p>For more information on recommenders, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateRecommender.html">CreateRecommender</a>.</p>',
    successDescription: 'Success',
  })
  .input(DescribeRecommenderRequestSchema)
  .output(DescribeRecommenderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
