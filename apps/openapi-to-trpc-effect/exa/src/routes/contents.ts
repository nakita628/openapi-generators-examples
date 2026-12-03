import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ContentsRequestSchema, ContentsResponseSchema } from '../components'

const t = initTRPC.create()

export const contentsRouter = t.router({
  postContents: t.procedure
    .input(Schema.toStandardSchemaV1(ContentsRequestSchema))
    .output(Schema.toStandardSchemaV1(ContentsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
