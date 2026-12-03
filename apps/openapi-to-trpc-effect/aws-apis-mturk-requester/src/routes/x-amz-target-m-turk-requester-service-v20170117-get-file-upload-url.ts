import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetFileUploadURLRequestSchema, GetFileUploadURLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURL: t.procedure
    .input(Schema.toStandardSchemaV1(GetFileUploadURLRequestSchema))
    .output(Schema.toStandardSchemaV1(GetFileUploadURLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
