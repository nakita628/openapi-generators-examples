import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ridesPagePagePerPagePerPageRouter = t.router({
  getRidesPagePagePerPagePerPage: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ page: Schema.Number, per_page: Schema.Number })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRidesPagePagePerPagePerPage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
