import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionUpdateConfigurationSetReputationMetricsEnabled = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateConfigurationSetReputationMetricsEnabled',
    description:
      '<p>Enables or disables the publishing of reputation metrics for emails sent using a specific configuration set in a given AWS Region. Reputation metrics include bounce and complaint rates. These metrics are published to Amazon CloudWatch. By using CloudWatch, you can create alarms when bounce or complaint rates exceed certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ConfigurationSetName: z.string(),
      Enabled: z.stringbool(),
      Action: z.literal('UpdateConfigurationSetReputationMetricsEnabled'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateConfigurationSetReputationMetricsEnabled = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateConfigurationSetReputationMetricsEnabled',
    description:
      '<p>Enables or disables the publishing of reputation metrics for emails sent using a specific configuration set in a given AWS Region. Reputation metrics include bounce and complaint rates. These metrics are published to Amazon CloudWatch. By using CloudWatch, you can create alarms when bounce or complaint rates exceed certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('UpdateConfigurationSetReputationMetricsEnabled'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
