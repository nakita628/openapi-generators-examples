import { os } from '@orpc/server'
import * as v from 'valibot'

export const getV1EmailDisposable = os
  .route({
    method: 'GET',
    path: '/v1/email/disposable',
    description:
      'The Disposable Email Checker API does checking on a single email address and returns if it is from a disposable email provider in either JSON or XML format.',
    successDescription: 'disposable email checker response',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['json', 'xml'])),
      email: v.string(),
      key: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
