import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const samlRouter = t.router({
  getSamlMetadata: t.procedure.input(v.partial(v.object({ download: v.boolean() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSamlAcs: t.procedure
    .input(
      v.partial(
        v.object({
          RelayState: v.union([
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.description(
                'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
              ),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
              ),
            ),
          ]),
          SAMLArt: v.string(),
          SAMLResponse: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
