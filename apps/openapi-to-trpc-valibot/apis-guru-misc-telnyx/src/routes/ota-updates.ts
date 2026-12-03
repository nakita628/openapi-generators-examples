import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CompleteOTAUpdateSchema,
  PaginationMetaSchema,
  SimplifiedOTAUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const otaUpdatesRouter = t.router({
  getOtaUpdates: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        'filter[status]': v.optional(
          v.pipe(
            v.picklist(['in-progress', 'completed', 'failed']),
            v.metadata({ examples: ['in-progress'] }),
          ),
        ),
        'filter[sim_card_id]': v.optional(v.string()),
        'filter[type]': v.optional(
          v.pipe(
            v.literal('sim_card_network_preferences'),
            v.metadata({ examples: ['sim_card_network_preferences'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(SimplifiedOTAUpdateSchema), meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOtaUpdatesId: t.procedure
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
    .output(v.partial(v.object({ data: CompleteOTAUpdateSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
