import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaginationMetaSchema, SIMCardOrderSchema, SimCardOrderCreateSchema } from '../components'

const t = initTRPC.create()

export const simCardOrdersRouter = t.router({
  getSimCardOrders: t.procedure
    .input(
      v.object({
        'filter[created_at]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] })),
        ),
        'filter[updated_at]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] })),
        ),
        'filter[quantity]': v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [21] })),
        ),
        'filter[cost.amount]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['2.53'] }))),
        'filter[cost.currency]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['USD'] }))),
        'filter[address.id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        ),
        'filter[address.street_address]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['311 W Superior St'] })),
        ),
        'filter[address.extended_address]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Suite 504'] })),
        ),
        'filter[address.locality]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Chicago'] })),
        ),
        'filter[address.administrative_area]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['IL'] })),
        ),
        'filter[address.country_code]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        ),
        'filter[address.postal_code]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['60654'] })),
        ),
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(SIMCardOrderSchema), meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardOrders: t.procedure
    .input(SimCardOrderCreateSchema)
    .output(v.partial(v.object({ data: SIMCardOrderSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardOrdersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardOrderSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
