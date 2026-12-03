import { os } from '@orpc/server'
import * as z from 'zod'

export const getV1EmailFree = os
  .route({
    method: 'GET',
    path: '/v1/email/free',
    description:
      'The Free Email Checker API does validation on a single email address and returns if it is from a free email provider in either JSON or XML format.',
    successDescription: 'free email checker response',
  })
  .input(
    z.object({
      format: z.enum(['json', 'xml']).exactOptional(),
      email: z.string(),
      key: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
