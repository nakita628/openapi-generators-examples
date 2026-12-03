import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeFleetAttributesOutputSchema, FleetIdOrArnListSchema } from '../components'

export const postXAmzTargetGameLiftDescribeFleetAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeFleetAttributes',
    description:
      '<p>Retrieves core fleet-wide properties, including the computing hardware and deployment configuration for all instances in the fleet.</p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To get attributes for one or more specific fleets, provide a list of fleet IDs or fleet ARNs. </p> </li> <li> <p>To get attributes for all fleets, do not provide a fleet identifier. </p> </li> </ul> <p>When requesting attributes for multiple fleets, use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <code>FleetAttributes</code> object is returned for each fleet requested, unless the fleet identifier is not found. </p> <note> <p>Some API operations limit the number of fleet IDs that allowed in one request. If a request exceeds this limit, the request fails and the error message contains the maximum allowed number.</p> </note> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      FleetIds: z
        .intersection(
          FleetIdOrArnListSchema,
          z
            .any()
            .meta({
              description:
                'A list of unique fleet identifiers to retrieve attributes for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeFleetAttributesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
