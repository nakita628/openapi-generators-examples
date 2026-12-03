import { os } from '@orpc/server'
import * as z from 'zod'
import { DigitalWalletTokenListSchema, DigitalWalletTokenSchema } from '../components'

export const getDigitalWalletTokens = os
  .route({
    method: 'GET',
    path: '/digital_wallet_tokens',
    summary: 'List Digital Wallet Tokens',
    successDescription: 'Digital Wallet Token List',
  })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDigitalWalletTokensDigitalWalletTokenId = os
  .route({
    method: 'GET',
    path: '/digital_wallet_tokens/{digital_wallet_token_id}',
    summary: 'Retrieve a Digital Wallet Token',
    successDescription: 'Digital Wallet Token',
  })
  .input(
    z.object({
      digital_wallet_token_id: z
        .string()
        .meta({ description: 'The identifier of the Digital Wallet Token.' }),
    }),
  )
  .output(DigitalWalletTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
