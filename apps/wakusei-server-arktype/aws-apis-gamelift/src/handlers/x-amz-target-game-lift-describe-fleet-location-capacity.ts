import { os } from '@orpc/server'
import {
  DescribeFleetLocationCapacityInputSchema,
  DescribeFleetLocationCapacityOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftDescribeFleetLocationCapacity = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeFleetLocationCapacity',
    description:
      '<p>Retrieves the resource capacity settings for a fleet location. The data returned includes the current capacity (number of EC2 instances) and some scaling settings for the requested fleet location. Use this operation to retrieve capacity information for a fleet\'s remote location or home Region (you can also retrieve home Region capacity by calling <code>DescribeFleetCapacity</code>).</p> <p>To retrieve capacity data, identify a fleet and location. </p> <p>If successful, a <code>FleetCapacity</code> object is returned for the requested fleet location. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html#gamelift-metrics-fleet">GameLift metrics for fleets</a> </p>',
    successDescription: 'Success',
  })
  .input(DescribeFleetLocationCapacityInputSchema)
  .output(DescribeFleetLocationCapacityOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
