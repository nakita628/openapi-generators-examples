import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getV1ValidationSingle: oc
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
    ),
}
