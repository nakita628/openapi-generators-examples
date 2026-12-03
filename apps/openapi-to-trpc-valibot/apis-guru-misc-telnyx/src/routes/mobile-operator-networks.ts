import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MobileOperatorNetworkSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const mobileOperatorNetworksRouter = t.router({
  getMobileOperatorNetworks: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        'filter[name][starts_with]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['AT'] })),
        ),
        'filter[name][contains]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['T&T'] }))),
        'filter[name][ends_with]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
        'filter[country_code]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        'filter[mcc]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['310'] }))),
        'filter[mnc]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['410'] }))),
        'filter[tadig]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['USACG'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(MobileOperatorNetworkSchema), meta: PaginationMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
