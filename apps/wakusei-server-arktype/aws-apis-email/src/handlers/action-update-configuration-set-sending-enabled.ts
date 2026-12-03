import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionUpdateConfigurationSetSendingEnabled = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateConfigurationSetSendingEnabled',
    description:
      '<p>Enables or disables email sending for messages sent using a specific configuration set in a given AWS Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending for a configuration set when the reputation metrics for that configuration set (such as your bounce on complaint rate) exceed certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      ConfigurationSetName: type('string'),
      Enabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'UpdateConfigurationSetSendingEnabled'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateConfigurationSetSendingEnabled = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateConfigurationSetSendingEnabled',
    description:
      '<p>Enables or disables email sending for messages sent using a specific configuration set in a given AWS Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending for a configuration set when the reputation metrics for that configuration set (such as your bounce on complaint rate) exceed certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'UpdateConfigurationSetSendingEnabled'"), Version: type("'2010-12-01'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
