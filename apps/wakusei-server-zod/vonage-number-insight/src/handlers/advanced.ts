import { os } from '@orpc/server'
import * as z from 'zod'
import {
  NiResponseAsyncSchema,
  NiResponseJsonAdvancedRoamingUnknownSchema,
  NiResponseJsonAdvancedSyncSchema,
} from '../components'

export const getAdvancedAsyncFormat = os
  .route({
    method: 'GET',
    path: '/advanced/async/{format}',
    summary: 'Advanced Number Insight (async)',
    description:
      'Provides [advanced number insight](/number-insight/overview#basic-standard-and-advanced-apis) number information **asynchronously** using the URL specified in the `callback` parameter.  recommends asynchronous use of the Number Insight Advanced API, to avoid timeouts.\n\nNote that this endpoint also supports `POST` requests.\n',
  })
  .input(
    z.object({
      format: z.enum(['json', 'xml']),
      callback: z.string(),
      number: z.string().regex(/^[0-9-+\(\)\s]*$/),
      country: z
        .string()
        .regex(/[A-Z]{2}/)
        .exactOptional(),
      cnam: z.stringbool().default(false).exactOptional(),
      ip: z.string().exactOptional(),
    }),
  )
  .output(z.xor([NiResponseAsyncSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdvancedFormat = os
  .route({
    method: 'GET',
    path: '/advanced/{format}',
    summary: 'Advanced Number Insight (sync)',
    description:
      'Provides [advanced number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number synchronously, in the same way that the basic and standard endpoints do.\n\nVonage recommends accessing the Advanced API **asynchronously** using the `/advanced/async` endpoint, to avoid timeouts.\n\nNote that this endpoint also supports `POST` requests.\n',
  })
  .input(
    z.object({
      format: z.enum(['json', 'xml']),
      real_time_data: z.stringbool().exactOptional(),
      number: z.string().regex(/^[0-9-+\(\)\s]*$/),
      country: z
        .string()
        .regex(/[A-Z]{2}/)
        .exactOptional(),
      cnam: z.stringbool().default(false).exactOptional(),
      ip: z.string().exactOptional(),
    }),
  )
  .output(z.xor([NiResponseJsonAdvancedSyncSchema, NiResponseJsonAdvancedRoamingUnknownSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
