import { os } from '@orpc/server'
import * as z from 'zod'
import { NiResponseJsonBasicSchema } from '../components'

export const getBasicFormat = os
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
  .output(NiResponseJsonBasicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
