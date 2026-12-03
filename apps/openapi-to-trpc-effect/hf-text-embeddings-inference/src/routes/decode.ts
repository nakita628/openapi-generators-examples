import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DecodeRequestSchema, DecodeResponseSchema } from '../components'

const t = initTRPC.create()

export const decodeRouter = t.router({
  postDecode: t.procedure
    .input(Schema.toStandardSchemaV1(DecodeRequestSchema))
    .output(Schema.toStandardSchemaV1(DecodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
