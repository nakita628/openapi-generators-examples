import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeLoggingOptionsResponseSchema,
  LoggingLevelSchema,
  PutLoggingOptionsResponseSchema,
} from '../components'

export const getLogging = os
  .route({
    method: 'GET',
    path: '/logging',
    description: 'Retrieves the current IoT SiteWise logging options.',
    successDescription: 'Success',
  })
  .output(DescribeLoggingOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLogging = os
  .route({
    method: 'PUT',
    path: '/logging',
    description: 'Sets logging options for IoT SiteWise.',
    successDescription: 'Success',
  })
  .input(
    type({
      loggingOptions: type({
        'level?': type(LoggingLevelSchema).and(
          type('unknown').describe('The IoT SiteWise logging verbosity level.'),
        ),
      }).describe('Contains logging options.'),
    }),
  )
  .output(PutLoggingOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
