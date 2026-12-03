import { initTRPC, TRPCError } from '@trpc/server'
import { FileResponseSchema } from '../components'

const t = initTRPC.create()

export const uploadsRouter = t.router({
  postUploads: t.procedure.output(FileResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
