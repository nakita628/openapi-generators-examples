import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ParserequestSchema } from '../components'

const t = initTRPC.create()

export const parseRouter = t.router({
  postParse: t.procedure
    .input(Schema.toStandardSchemaV1(ParserequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
