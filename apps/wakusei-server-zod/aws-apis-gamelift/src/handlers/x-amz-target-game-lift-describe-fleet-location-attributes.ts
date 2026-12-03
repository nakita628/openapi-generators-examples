import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeFleetLocationAttributesOutputSchema,
  FleetIdOrArnSchema,
  LocationListSchema,
} from '../components'

export const postXAmzTargetGameLiftDescribeFleetLocationAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeFleetLocationAttributes',
    description:
      '<p>Retrieves information on a fleet\'s remote locations, including life-cycle status and any suspended fleet activity. </p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To get data for specific locations, provide a fleet identifier and a list of locations. Location data is returned in the order that it is requested. </p> </li> <li> <p>To get data for all locations, provide a fleet identifier only. Location data is returned in no particular order. </p> </li> </ul> <p>When requesting attributes for multiple locations, use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <code>LocationAttributes</code> object is returned for each requested location. If the fleet does not have a requested location, no information is returned. This operation does not return the home Region. To get information on a fleet\'s home Region, call <code>DescribeFleetAttributes</code>.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      FleetId: z.intersection(
        FleetIdOrArnSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the fleet to retrieve remote locations for. You can use either the fleet ID or ARN value.',
          }),
      ),
      Locations: z
        .intersection(
          LocationListSchema,
          z
            .any()
            .meta({
              description:
                'A list of fleet locations to retrieve information for. Specify locations in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeFleetLocationAttributesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
