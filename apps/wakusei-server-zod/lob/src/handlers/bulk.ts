import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IntlVerificationsPayloadSchema,
  IntlVerificationsSchema,
  MultipleComponentsSchema,
  UsVerificationsSchema,
} from '../components'

export const postBulkUsVerifications = os
  .route({
    method: 'POST',
    path: '/bulk/us_verifications',
    tags: ['US Verifications'],
    summary: 'Bulk Verify',
    description:
      'Verify a list of US or US territory addresses _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
    successDescription: 'Returns a list of US verification objects.',
  })
  .input(
    z.object({
      case: z.enum(['upper', 'proper']).default('upper').exactOptional(),
      addresses: z.array(MultipleComponentsSchema).min(1).max(20),
    }),
  )
  .output(UsVerificationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBulkIntlVerifications = os
  .route({
    method: 'POST',
    path: '/bulk/intl_verifications',
    tags: ['Intl Verifications'],
    summary: 'Bulk Verify',
    description:
      'Verify a list of international (except US or US territories) address _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
    successDescription: 'Returns an array of international verification objects.',
  })
  .input(IntlVerificationsPayloadSchema)
  .output(IntlVerificationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
