import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ChronologicalOrderSchema,
  EarlierTimeSchema,
  GetResourceConfigHistoryResponseSchema,
  LaterTimeSchema,
  ResourceIdSchema,
  ResourceTypeSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetResourceConfigHistory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory',
    description:
      '<p>Returns a list of <code>ConfigurationItems</code> for the specified resource. The list contains details about each state of the resource during the specified time interval. If you specified a retention period to retain your <code>ConfigurationItems</code> between a minimum of 30 days and a maximum of 7 years (2557 days), Config returns the <code>ConfigurationItems</code> for the specified retention period. </p> <p>The response is paginated. By default, Config returns a limit of 10 configuration items per page. You can customize this number with the <code>limit</code> parameter. The response includes a <code>nextToken</code> string. To get the next page of results, run the request again and specify the string for the <code>nextToken</code> parameter.</p> <note> <p>Each call to the API is limited to span a duration of seven days. It is likely that the number of records returned is smaller than the specified <code>limit</code>. In such cases, you can make another call, using the <code>nextToken</code>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      'limit?': type('string'),
      'nextToken?': type('string'),
      resourceType: type(ResourceTypeSchema).and(type('unknown').describe('The resource type.')),
      resourceId: type(ResourceIdSchema).and(
        type('unknown').describe('The ID of the resource (for example., <code>sg-xxxxxx</code>).'),
      ),
      'laterTime?': type(LaterTimeSchema).and(
        type('unknown').describe(
          'The time stamp that indicates a later time. If not specified, current time is taken.',
        ),
      ),
      'earlierTime?': type(EarlierTimeSchema).and(
        type('unknown').describe(
          'The time stamp that indicates an earlier time. If not specified, the action returns paginated results that contain configuration items that start when the first configuration item was recorded.',
        ),
      ),
      'chronologicalOrder?': type(ChronologicalOrderSchema).and(
        type('unknown').describe(
          'The chronological order for configuration items listed. By default, the results are listed in reverse chronological order.',
        ),
      ),
    }),
  )
  .output(GetResourceConfigHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
