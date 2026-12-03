import { os } from '@orpc/server'
import * as z from 'zod'
import { NiResponseJsonStandardSchema } from '../components'

export const getStandardFormat = os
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
  .output(z.xor([NiResponseJsonStandardSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
