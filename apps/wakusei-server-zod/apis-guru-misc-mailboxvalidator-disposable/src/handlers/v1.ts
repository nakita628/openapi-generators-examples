import { os } from '@orpc/server'
import * as z from 'zod'

export const getV1EmailDisposable = os
  .route({
    method: 'GET',
    path: '/v1/email/disposable',
    description:
      'The Disposable Email Checker API does checking on a single email address and returns if it is from a disposable email provider in either JSON or XML format.',
    successDescription: 'disposable email checker response',
  })
  .input(
    z.object({
      format: z.enum(['json', 'xml']).exactOptional(),
      email: z.string(),
      key: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
