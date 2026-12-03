import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CardSchema, SetResumeSchema, SetSchema } from '../components'

const t = initTRPC.create()

export const setsRouter = t.router({
  getSets: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SetResumeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetsSet: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String })))
    .output(Schema.toStandardSchemaV1(SetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetsSetCardLocalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String, cardLocalId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(CardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
