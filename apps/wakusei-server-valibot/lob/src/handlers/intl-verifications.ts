import { os } from '@orpc/server'
import { IntlVerificationSchema, IntlVerificationWritableSchema } from '../components'

export const postIntlVerifications = os
  .route({
    method: 'POST',
    path: '/intl_verifications',
    tags: ['Intl Verifications'],
    summary: 'Single Verify',
    description:
      'Verify an international (except US or US territories) address _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
    successDescription: 'Returns an international verification object.',
  })
  .input(IntlVerificationWritableSchema)
  .output(IntlVerificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
