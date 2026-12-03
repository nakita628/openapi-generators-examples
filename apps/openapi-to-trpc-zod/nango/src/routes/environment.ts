import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const environmentRouter = t.router({
  postEnvironmentWebhookSigningKeyRotate: t.procedure
    .input(
      z.strictObject({
        webhook_signing_key: z
          .uuid()
          .regex(
            /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
          )
          .meta({
            description:
              'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
            examples: ['8a27fe09-327c-43ec-8f75-b1f212904f45'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.object({
          webhook_signing_key: z
            .string()
            .meta({
              description: 'The new webhook signing key',
              examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
            }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
