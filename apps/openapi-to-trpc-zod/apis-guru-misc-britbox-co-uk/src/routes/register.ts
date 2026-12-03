import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccessTokenSchema } from '../components'

const t = initTRPC.create()

export const registerRouter = t.router({
  postRegister: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        email: z.string(),
        firstName: z.string().exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'The code of the preferred language for the primary profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
          })
          .exactOptional(),
        lastName: z.string().exactOptional(),
        marketing: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to receive marketing material or not. Default to true.' })
          .exactOptional(),
        password: z.string(),
        pin: z.string().meta({ description: 'The primary account pin.' }).exactOptional(),
        segments: z
          .array(z.string())
          .meta({ description: 'The segments to apply to the primary profile.' })
          .exactOptional(),
      }),
    )
    .output(z.array(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
