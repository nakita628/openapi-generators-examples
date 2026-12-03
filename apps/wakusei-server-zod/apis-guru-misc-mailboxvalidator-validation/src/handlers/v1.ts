import { os } from '@orpc/server'
import * as z from 'zod'

export const getV1ValidationSingle = os
  .route({
    method: 'GET',
    path: '/v1/validation/single',
    description:
      'The Single Validation API does validation on a single email address and returns all the validation results in either JSON or XML format.',
    successDescription: 'single email validation response',
  })
  .input(
    z.object({
      format: z.enum(['json', 'xml']).exactOptional(),
      email: z.string(),
      key: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
