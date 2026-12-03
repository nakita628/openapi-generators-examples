import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeScalingPoliciesOutputSchema,
  FleetIdOrArnSchema,
  LocationStringModelSchema,
  ScalingStatusTypeSchema,
} from '../components'

export const postXAmzTargetGameLiftDescribeScalingPolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeScalingPolicies',
    description:
      "<p>Retrieves all scaling policies applied to a fleet.</p> <p>To get a fleet's scaling policies, specify the fleet ID. You can filter this request by policy status, such as to retrieve only active scaling policies. Use the pagination parameters to retrieve results as a set of sequential pages. If successful, set of <code>ScalingPolicy</code> objects is returned for the fleet.</p> <p>A fleet may have all of its scaling policies suspended. This operation does not affect the status of the scaling policies, which remains ACTIVE.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      FleetId: v.intersect([
        FleetIdOrArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the fleet for which to retrieve scaling policies. You can use either the fleet ID or ARN value.',
          ),
        ),
      ]),
      StatusFilter: v.optional(
        v.intersect([
          ScalingStatusTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Scaling policy status to filter results on. A scaling policy is only in force when in an <code>ACTIVE</code> status.</p> <ul> <li> <p> <b>ACTIVE</b> -- The scaling policy is currently in force.</p> </li> <li> <p> <b>UPDATEREQUESTED</b> -- A request to update the scaling policy has been received.</p> </li> <li> <p> <b>UPDATING</b> -- A change is being made to the scaling policy.</p> </li> <li> <p> <b>DELETEREQUESTED</b> -- A request to delete the scaling policy has been received.</p> </li> <li> <p> <b>DELETING</b> -- The scaling policy is being deleted.</p> </li> <li> <p> <b>DELETED</b> -- The scaling policy has been deleted.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred in creating the policy. It should be removed and recreated.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      Location: v.optional(
        v.intersect([
          LocationStringModelSchema,
          v.pipe(
            v.any(),
            v.description(
              " The fleet location. If you don't specify this value, the response contains the scaling policies of every location in the fleet. ",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeScalingPoliciesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
