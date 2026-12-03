import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Id: z
        .string()
        .regex(
          /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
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
    z.object({
      Id: z
        .string()
        .regex(
          /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        ),
      TelephonyConfig: z
        .object({
          Distributions: z
            .intersection(
              DistributionListSchema,
              z.any().meta({ description: 'Information about traffic distributions.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The distribution of traffic between the instance and its replicas.' })
        .exactOptional(),
    }),
  )
  .output(UpdateTrafficDistributionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
