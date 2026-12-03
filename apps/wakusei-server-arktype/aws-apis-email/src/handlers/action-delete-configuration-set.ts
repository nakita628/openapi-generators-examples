import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteConfigurationSet = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteConfigurationSet',
    description:
      '<p>Deletes a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      ConfigurationSetName: type('string'),
      Action: type("'DeleteConfigurationSet'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteConfigurationSet = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteConfigurationSet',
    description:
      '<p>Deletes a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteConfigurationSet'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
