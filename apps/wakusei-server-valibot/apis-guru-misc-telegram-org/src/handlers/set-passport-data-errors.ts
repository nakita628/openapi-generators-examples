import { os } from '@orpc/server'
import * as v from 'valibot'
import { PassportElementErrorSchema } from '../components'

export const postSetPassportDataErrors = os
  .route({
    method: 'POST',
    path: '/setPassportDataErrors',
    description:
      "Informs a user that some of the Telegram Passport elements they provided contains errors. The user will not be able to re-submit their Passport to you until the errors are fixed (the contents of the field for which you returned the error must change). Returns *True* on success.\n\nUse this if the data submitted by the user doesn't satisfy the standards your service requires for any reason. For example, if a birthday date seems invalid, a submitted document is blurry, a scan shows evidence of tampering, etc. Supply some details in the error message to make sure the user knows how to correct the issues.",
  })
  .input(
    v.object({
      errors: v.pipe(
        v.array(PassportElementErrorSchema),
        v.description('A JSON-serialized array describing the errors'),
      ),
      user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User identifier')),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
