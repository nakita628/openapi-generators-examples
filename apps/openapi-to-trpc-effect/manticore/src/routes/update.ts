import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDocumentRequestSchema, UpdateResponseSchema } from '../components'

const t = initTRPC.create()

export const updateRouter = t.router({
  postUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
