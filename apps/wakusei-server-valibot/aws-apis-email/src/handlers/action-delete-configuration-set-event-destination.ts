import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteConfigurationSetEventDestination = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteConfigurationSetEventDestination',
    description:
      '<p>Deletes a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ConfigurationSetName: v.string(),
      EventDestinationName: v.string(),
      Action: v.literal('DeleteConfigurationSetEventDestination'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteConfigurationSetEventDestination = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteConfigurationSetEventDestination',
    description:
      '<p>Deletes a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteConfigurationSetEventDestination'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
