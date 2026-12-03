import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const illustratorsRouter = t.router({
  getIllustrators: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIllustratorsIllustrator: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ illustrator: Schema.String })))
    .output(Schema.toStandardSchemaV1(StringEndpointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
