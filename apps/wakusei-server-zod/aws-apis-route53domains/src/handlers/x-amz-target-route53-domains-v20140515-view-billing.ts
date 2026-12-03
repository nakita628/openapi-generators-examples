import { os } from '@orpc/server'
import * as z from 'zod'
import { TimestampSchema, ViewBillingResponseSchema } from '../components'

export const postXAmzTargetRoute53DomainsV20140515ViewBilling = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.ViewBilling',
    description:
      'Returns all the domain-related billing records for the current Amazon Web Services account for a specified period',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxItems: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Start: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'The beginning date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
            }),
        )
        .exactOptional(),
      End: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'The end date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ViewBillingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
