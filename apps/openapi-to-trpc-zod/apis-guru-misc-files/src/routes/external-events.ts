import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExternalEventEntitySchema } from '../components'

const t = initTRPC.create()

export const externalEventsRouter = t.router({
  getExternalEvents: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
      }),
    )
    .output(z.array(ExternalEventEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalEvents: t.procedure.output(ExternalEventEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExternalEventsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ExternalEventEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
