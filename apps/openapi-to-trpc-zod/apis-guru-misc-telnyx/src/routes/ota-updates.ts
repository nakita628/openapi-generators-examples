import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CompleteOTAUpdateSchema,
  PaginationMetaSchema,
  SimplifiedOTAUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const otaUpdatesRouter = t.router({
  getOtaUpdates: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[status]': z
          .enum(['in-progress', 'completed', 'failed'])
          .meta({ examples: ['in-progress'] })
          .exactOptional(),
        'filter[sim_card_id]': z.string().exactOptional(),
        'filter[type]': z
          .literal('sim_card_network_preferences')
          .meta({ examples: ['sim_card_network_preferences'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(SimplifiedOTAUpdateSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOtaUpdatesId: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: CompleteOTAUpdateSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
