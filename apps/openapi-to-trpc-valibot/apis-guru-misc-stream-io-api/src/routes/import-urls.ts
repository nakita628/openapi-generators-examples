import { initTRPC, TRPCError } from '@trpc/server'
import { CreateImportURLRequestSchema, CreateImportURLResponseSchema } from '../components'

const t = initTRPC.create()

export const importUrlsRouter = t.router({
  postImportUrls: t.procedure
    .input(CreateImportURLRequestSchema)
    .output(CreateImportURLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
