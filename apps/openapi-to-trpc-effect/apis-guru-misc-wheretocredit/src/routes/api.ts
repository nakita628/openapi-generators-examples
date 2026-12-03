import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CalculateResultSchema, ItinerarySchema, ProgramSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApi10Calculate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.NullOr(Schema.Array(ItinerarySchema)).annotate({
          description:
            'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CalculateResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi10Programs: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ProgramSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
