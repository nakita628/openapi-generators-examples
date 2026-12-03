import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EntryInfoResponseSchema, InfoResponseSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure.output(Schema.toStandardSchemaV1(InfoResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInfoEntry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ entry: Schema.String })))
    .output(Schema.toStandardSchemaV1(EntryInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
