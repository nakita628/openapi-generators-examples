import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CurrencySchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  postCurrenciesSiteCurrencyIdAddSchedule: t.procedure
    .input(v.object({ 'site-currency-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          scheduled_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Timestamp at which the scheduled exchange rate is to be updated on your site.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          currency: v.pipe(
            CurrencySchema,
            v.description('Resource object representing currency\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCurrencies: t.procedure
    .output(
      v.pipe(
        v.object({
          currency: v.pipe(
            CurrencySchema,
            v.description('Resource object representing currency\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurrenciesSiteCurrencyId: t.procedure
    .input(v.object({ 'site-currency-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          currency: v.pipe(
            CurrencySchema,
            v.description('Resource object representing currency\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCurrenciesSiteCurrencyId: t.procedure
    .input(v.object({ 'site-currency-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          currency: v.pipe(
            CurrencySchema,
            v.description('Resource object representing currency\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCurrenciesSiteCurrencyIdRemoveSchedule: t.procedure
    .input(v.object({ 'site-currency-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          scheduled_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Timestamp at which the scheduled exchange rate is to be updated on your site.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          currency: v.pipe(
            CurrencySchema,
            v.description('Resource object representing currency\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurrenciesList: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  currency: v.pipe(
                    CurrencySchema,
                    v.description('Resource object representing currency'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
