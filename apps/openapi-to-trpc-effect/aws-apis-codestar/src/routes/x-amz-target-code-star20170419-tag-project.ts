import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagProjectRequestSchema, TagProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419TagProjectRouter = t.router({
  postXAmzTargetCodeStar20170419TagProject: t.procedure
    .input(Schema.toStandardSchemaV1(TagProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(TagProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
