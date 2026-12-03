import { os } from '@orpc/server'
import { type } from 'arktype'
import { PassportElementErrorSchema } from '../components'

export const postSetPassportDataErrors = os
  .route({
    method: 'POST',
    path: '/setPassportDataErrors',
    description:
      "Informs a user that some of the Telegram Passport elements they provided contains errors. The user will not be able to re-submit their Passport to you until the errors are fixed (the contents of the field for which you returned the error must change). Returns *True* on success.\n\nUse this if the data submitted by the user doesn't satisfy the standards your service requires for any reason. For example, if a birthday date seems invalid, a submitted document is blurry, a scan shows evidence of tampering, etc. Supply some details in the error message to make sure the user knows how to correct the issues.",
  })
  .input(
    type({
      errors: type(PassportElementErrorSchema)
        .array()
        .describe('A JSON-serialized array describing the errors'),
      user_id: type('number.integer').describe('User identifier'),
    }),
  )
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
