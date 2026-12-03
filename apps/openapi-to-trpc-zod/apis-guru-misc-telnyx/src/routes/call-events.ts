import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CallEventSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const callEventsRouter = t.router({
  getCallEvents: t.procedure
    .input(
      z.object({
        'filter[call_leg_id]': z.uuid().exactOptional(),
        'filter[call_session_id]': z.uuid().exactOptional(),
        'filter[status]': z
          .enum(['delivered', 'failed'])
          .meta({ examples: ['delivered'] })
          .exactOptional(),
        'filter[type]': z
          .enum(['command', 'webhook'])
          .meta({ examples: ['webhook'] })
          .exactOptional(),
        'filter[event_timestamp][gt]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[event_timestamp][gte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[event_timestamp][lt]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[event_timestamp][lte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[event_timestamp][eq]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CallEventSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
