import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeliveryMethodEnumSchema,
  PaginatedSSFStreamListSchema,
  SSFStreamSchema,
} from '../components'

const t = initTRPC.create()

export const ssfRouter = t.router({
  getSsfStreams: t.procedure
    .input(
      z.object({
        delivery_method: DeliveryMethodEnumSchema.exactOptional(),
        endpoint_url: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedSSFStreamListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsfStreamsUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(SSFStreamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSsfStreamsUuid: t.procedure.input(z.object({ uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
