import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxItems?': type('string'),
      'Marker?': type('string'),
      'Start?': type(TimestampSchema).and(
        type('unknown').describe(
          'The beginning date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
        ),
      ),
      'End?': type(TimestampSchema).and(
        type('unknown').describe(
          'The end date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
        ),
      ),
    }),
  )
  .output(ViewBillingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
