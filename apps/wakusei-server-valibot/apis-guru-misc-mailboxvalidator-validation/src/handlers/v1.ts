import { os } from '@orpc/server'
import * as v from 'valibot'

export const getV1ValidationSingle = os
  .route({
    method: 'GET',
    path: '/v1/validation/single',
    description:
      'The Single Validation API does validation on a single email address and returns all the validation results in either JSON or XML format.',
    successDescription: 'single email validation response',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['json', 'xml'])),
      email: v.string(),
      key: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
