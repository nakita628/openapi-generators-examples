import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OffsetSchema, SalesLineSchema } from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnything: t.procedure
    .output(
      z.object({
        dateTime: z.iso.datetime({ offset: true }).exactOptional(),
        offsetAfter: OffsetSchema.exactOptional(),
        offsetBefore: OffsetSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnything: t.procedure.output(z.array(SalesLineSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnything: t.procedure
    .input(z.object({ circular: OffsetSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
