import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UntagProjectRequestSchema, UntagProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419UntagProjectRouter = t.router({
  postXAmzTargetCodeStar20170419UntagProject: t.procedure
    .input(Schema.toStandardSchemaV1(UntagProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(UntagProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
