import { os } from '@orpc/server'
import { type } from 'arktype'
import { GlobalAlertSchema } from '../components'

export const getGlobalAlerts = os
  .route({
    method: 'GET',
    path: '/GlobalAlerts/',
    tags: [''],
    description:
      'Gets any active global alert for display in the forum banners, help pages, etc. Usually used for DOC alerts.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      'includestreaming?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'Response?': type(GlobalAlertSchema).array(),
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
