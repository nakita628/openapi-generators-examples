import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const environmentRouter = t.router({
  postEnvironmentWebhookSigningKeyRotate: t.procedure
    .input(
      v.partial(
        v.strictObject({
          webhook_signing_key: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
              ),
            ),
            v.description(
              'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
            ),
            v.metadata({ examples: ['8a27fe09-327c-43ec-8f75-b1f212904f45'] }),
          ),
        }),
      ),
    )
    .output(
      v.object({
        data: v.object({
          webhook_signing_key: v.pipe(
            v.string(),
            v.description('The new webhook signing key'),
            v.metadata({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
