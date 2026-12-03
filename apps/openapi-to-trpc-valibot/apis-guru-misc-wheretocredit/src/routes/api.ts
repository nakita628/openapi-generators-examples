import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CalculateResultSchema, ItinerarySchema, ProgramSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApi10Calculate: t.procedure
    .input(
      v.pipe(
        v.nullable(v.array(ItinerarySchema)),
        v.description(
          'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
        ),
      ),
    )
    .output(v.array(CalculateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi10Programs: t.procedure.output(v.array(ProgramSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
