import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetAvailableLocales = os
  .route({
    method: 'GET',
    path: '/GetAvailableLocales/',
    tags: [''],
    description: 'List of available localization cultures',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    type({
      'Response?': type({ '[string]': 'string' }),
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
