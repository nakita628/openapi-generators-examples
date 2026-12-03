import { os } from '@orpc/server'
import * as v from 'valibot'
import { TypesAcknowledgedResponseBaseSchema, TypesDurationSchema } from '../components'

export const postEncryptionReset = os
  .route({
    method: 'POST',
    path: '/_encryption/_reset',
    tags: ['security'],
    summary: 'Reset the project encryption key',
    description:
      'Destroy the current project encryption key (PEK) and generate a new one.\nThis is the recovery path for when the on-disk encrypted PEK becomes permanently\ninaccessible, for example because the key encryption material protecting it was lost.\n\nAll data that was encrypted under the destroyed key becomes permanently unrecoverable.\nEach feature that stores encrypted data decides how to handle its own data during the\nreset: some features drop the encrypted values entirely, while others preserve the rest\nof the affected data and only clear the values that can no longer be decrypted.\n\nBecause this operation causes permanent data loss, it requires the `accept_data_loss`\nquery parameter to be set to `true`.',
  })
  .input(
    v.object({
      accept_data_loss: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
