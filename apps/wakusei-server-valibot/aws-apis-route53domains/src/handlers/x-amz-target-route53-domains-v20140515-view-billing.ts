import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxItems: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Start: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The beginning date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
            ),
          ),
        ]),
      ),
      End: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The end date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ViewBillingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
