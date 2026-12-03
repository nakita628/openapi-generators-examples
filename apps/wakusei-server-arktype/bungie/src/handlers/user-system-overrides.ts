import { os } from '@orpc/server'
import { type } from 'arktype'
import { CommonModelsCoreSystemSchema } from '../components'

export const getUserSystemOverrides = os
  .route({
    method: 'GET',
    path: '/UserSystemOverrides/',
    tags: [''],
    description:
      'Get the user-specific system overrides that should be respected alongside common systems.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    type({
      'Response?': type({ '[string]': CommonModelsCoreSystemSchema }),
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
