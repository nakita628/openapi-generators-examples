import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getV1EmailDisposable: oc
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
    ),
}
