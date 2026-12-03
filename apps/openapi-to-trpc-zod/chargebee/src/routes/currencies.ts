import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CurrencySchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  postCurrenciesSiteCurrencyIdAddSchedule: t.procedure
    .input(z.object({ 'site-currency-id': z.string() }))
    .output(
      z
        .object({
          scheduled_at: z
            .int()
            .meta({
              description:
                'Timestamp at which the scheduled exchange rate is to be updated on your site.\n',
              examples: [null],
              deprecated: false,
            }),
          currency: CurrencySchema.meta({ description: 'Resource object representing currency\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCurrencies: t.procedure
    .output(
      z
        .object({
          currency: CurrencySchema.meta({ description: 'Resource object representing currency\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurrenciesSiteCurrencyId: t.procedure
    .input(z.object({ 'site-currency-id': z.string() }))
    .output(
      z
        .object({
          currency: CurrencySchema.meta({ description: 'Resource object representing currency\n' }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCurrenciesSiteCurrencyId: t.procedure
    .input(z.object({ 'site-currency-id': z.string() }))
    .output(
      z
        .object({
          currency: CurrencySchema.meta({ description: 'Resource object representing currency\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCurrenciesSiteCurrencyIdRemoveSchedule: t.procedure
    .input(z.object({ 'site-currency-id': z.string() }))
    .output(
      z
        .object({
          scheduled_at: z
            .int()
            .meta({
              description:
                'Timestamp at which the scheduled exchange rate is to be updated on your site.\n',
              examples: [null],
              deprecated: false,
            }),
          currency: CurrencySchema.meta({ description: 'Resource object representing currency\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurrenciesList: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  currency: CurrencySchema.meta({
                    description: 'Resource object representing currency',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
