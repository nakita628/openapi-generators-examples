import { os } from '@orpc/server'
import * as v from 'valibot'
import { UsVerificationSchema } from '../components'

export const postUsVerifications = os
  .route({
    method: 'POST',
    path: '/us_verifications',
    tags: ['US Verifications'],
    summary: 'Single Verify',
    description:
      'Verify a US or US territory address _with a live API key_. The address can be in components (e.g. `primary_line` is "210 King Street", `zip_code` is "94107") or as a single string (e.g. "210 King Street 94107"), but not as both. Requests using a test API key validate required fields but return empty values unless specific `primary_line` values are provided. See the [US Verifications Test Environment](#section/US-Verifications-Test-Env) for details.',
    successDescription: 'Returns a US verification object.',
  })
  .input(v.object({ case: v.optional(v.optional(v.picklist(['upper', 'proper']), 'upper')) }))
  .output(UsVerificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
