import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      loggingOptions: v.pipe(
        v.partial(
          v.object({
            level: v.intersect([
              LoggingLevelSchema,
              v.pipe(v.any(), v.description('The IoT SiteWise logging verbosity level.')),
            ]),
          }),
        ),
        v.description('Contains logging options.'),
      ),
    }),
  )
  .output(PutLoggingOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
