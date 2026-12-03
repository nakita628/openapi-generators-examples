import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetectResultSchema, ImageUrlSchema } from '../components'

const t = initTRPC.create()

export const detectRouter = t.router({
  postDetect: t.procedure
    .input(Schema.toStandardSchemaV1(ImageUrlSchema))
    .output(Schema.toStandardSchemaV1(DetectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
