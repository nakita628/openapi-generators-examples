import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateUploadUrlResponseSchema } from '../components'

const t = initTRPC.create()

export const createuploadurlRouter = t.router({
  postCreateuploadurl: t.procedure
    .output(Schema.toStandardSchemaV1(CreateUploadUrlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
