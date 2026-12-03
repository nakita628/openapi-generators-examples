import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AreaOfInterestResultSchema, ImageUrlSchema } from '../components'

const t = initTRPC.create()

export const areaOfInterestRouter = t.router({
  postAreaOfInterest: t.procedure
    .input(Schema.toStandardSchemaV1(ImageUrlSchema))
    .output(Schema.toStandardSchemaV1(AreaOfInterestResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
