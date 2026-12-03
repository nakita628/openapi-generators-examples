import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DigitalWalletTokenListSchema, DigitalWalletTokenSchema } from '../components'

const t = initTRPC.create()

export const digitalWalletTokensRouter = t.router({
  getDigitalWalletTokens: t.procedure
    .input(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .int()
          .min(0)
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        card_id: z
          .string()
          .meta({
            description: 'Filter Digital Wallet Tokens to ones belonging to the specified Card.',
          })
          .exactOptional(),
        'created_at.after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
      }),
    )
    .output(DigitalWalletTokenListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDigitalWalletTokensDigitalWalletTokenId: t.procedure
    .input(
      z.object({
        digital_wallet_token_id: z
          .string()
          .meta({ description: 'The identifier of the Digital Wallet Token.' }),
      }),
    )
    .output(DigitalWalletTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
