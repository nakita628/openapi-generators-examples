import { initTRPC, TRPCError } from '@trpc/server'
import { AttachResourceRequestSchema, AttachedResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const resourceAttachUrlPathPlaceholderRouter = t.router({
  postResourceAttachUrlPathPlaceholder: t.procedure
    .input(AttachResourceRequestSchema)
    .output(AttachedResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
