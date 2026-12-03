import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttachResourceRequestSchema, AttachedResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const resourceAttachUrlPathPlaceholderRouter = t.router({
  postResourceAttachUrlPathPlaceholder: t.procedure
    .input(Schema.toStandardSchemaV1(AttachResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(AttachedResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
