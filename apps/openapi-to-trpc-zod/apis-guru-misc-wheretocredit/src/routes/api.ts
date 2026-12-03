import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CalculateResultSchema, ItinerarySchema, ProgramSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApi10Calculate: t.procedure
    .input(
      z
        .array(ItinerarySchema)
        .nullable()
        .meta({
          description:
            'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
        }),
    )
    .output(z.array(CalculateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi10Programs: t.procedure.output(z.array(ProgramSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
