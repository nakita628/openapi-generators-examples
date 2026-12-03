import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionUpdateConfigurationSetReputationMetricsEnabled = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateConfigurationSetReputationMetricsEnabled',
    description:
      '<p>Enables or disables the publishing of reputation metrics for emails sent using a specific configuration set in a given AWS Region. Reputation metrics include bounce and complaint rates. These metrics are published to Amazon CloudWatch. By using CloudWatch, you can create alarms when bounce or complaint rates exceed certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      ConfigurationSetName: type('string'),
      Enabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'UpdateConfigurationSetReputationMetricsEnabled'"),
      Version: type("'2010-12-01'"),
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
    type({
      Action: type("'UpdateConfigurationSetReputationMetricsEnabled'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
