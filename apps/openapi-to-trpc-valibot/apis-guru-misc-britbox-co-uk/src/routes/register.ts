import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccessTokenSchema } from '../components'

const t = initTRPC.create()

export const registerRouter = t.router({
  postRegister: t.procedure
    .input(
      v.object({
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
        email: v.string(),
        firstName: v.optional(v.string()),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The code of the preferred language for the primary profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
            ),
          ),
        ),
        lastName: v.optional(v.string()),
        marketing: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to receive marketing material or not. Default to true.'),
        ),
        password: v.string(),
        pin: v.optional(v.pipe(v.string(), v.description('The primary account pin.'))),
        segments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The segments to apply to the primary profile.'),
          ),
        ),
      }),
    )
    .output(v.array(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
