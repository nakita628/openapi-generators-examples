import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DistributionListSchema,
  GetTrafficDistributionResponseSchema,
  UpdateTrafficDistributionResponseSchema,
} from '../components'

export const getTrafficDistributionId = os
  .route({
    method: 'GET',
    path: '/traffic-distribution/{Id}',
    description:
      'Retrieves the current traffic distribution for a given traffic distribution group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Id: v.pipe(
        v.string(),
        v.regex(
          /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        ),
      ),
    }),
  )
  .output(GetTrafficDistributionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTrafficDistributionId = os
  .route({
    method: 'PUT',
    path: '/traffic-distribution/{Id}',
    description:
      '<p>Updates the traffic distribution for a given traffic distribution group. </p> <p>For more information about updating a traffic distribution group, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/update-telephony-traffic-distribution.html">Update telephony traffic distribution across Amazon Web Services Regions </a> in the <i>Amazon Connect Administrator Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Id: v.pipe(
        v.string(),
        v.regex(
          /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        ),
      ),
      TelephonyConfig: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Distributions: v.intersect([
                DistributionListSchema,
                v.pipe(v.any(), v.description('Information about traffic distributions.')),
              ]),
            }),
          ),
          v.description('The distribution of traffic between the instance and its replicas.'),
        ),
      ),
    }),
  )
  .output(UpdateTrafficDistributionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
