import { initTRPC, TRPCError } from '@trpc/server'
import { CreateUploadUrlResponseSchema } from '../components'

const t = initTRPC.create()

export const createuploadurlRouter = t.router({
  postCreateuploadurl: t.procedure.output(CreateUploadUrlResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
