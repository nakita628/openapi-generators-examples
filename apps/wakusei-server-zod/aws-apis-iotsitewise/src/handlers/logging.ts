import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      loggingOptions: z
        .object({
          level: z
            .intersection(
              LoggingLevelSchema,
              z.any().meta({ description: 'The IoT SiteWise logging verbosity level.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Contains logging options.' }),
    }),
  )
  .output(PutLoggingOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
