import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  NiResponseAsyncSchema,
  NiResponseJsonAdvancedRoamingUnknownSchema,
  NiResponseJsonAdvancedSyncSchema,
  NiResponseJsonBasicSchema,
  NiResponseJsonStandardSchema,
} from './components'

export const contract = {
  getAdvancedAsyncFormat: oc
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
    .output(z.xor([NiResponseAsyncSchema])),
  getAdvancedFormat: oc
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
    .output(z.xor([NiResponseJsonAdvancedSyncSchema, NiResponseJsonAdvancedRoamingUnknownSchema])),
  getBasicFormat: oc
    .route({
      method: 'GET',
      path: '/basic/{format}',
      summary: 'Basic Number Insight',
      description:
        'Provides [basic number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n',
    })
    .input(
      z.object({
        format: z.enum(['json', 'xml']),
        number: z.string().regex(/^[0-9-+\(\)\s]*$/),
        country: z
          .string()
          .regex(/[A-Z]{2}/)
          .exactOptional(),
      }),
    )
    .output(NiResponseJsonBasicSchema),
  getStandardFormat: oc
    .route({
      method: 'GET',
      path: '/standard/{format}',
      summary: 'Standard Number Insight',
      description:
        'Provides [standard number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n',
    })
    .input(
      z.object({
        format: z.enum(['json', 'xml']),
        number: z.string().regex(/^[0-9-+\(\)\s]*$/),
        country: z
          .string()
          .regex(/[A-Z]{2}/)
          .exactOptional(),
        cnam: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.xor([NiResponseJsonStandardSchema])),
}
