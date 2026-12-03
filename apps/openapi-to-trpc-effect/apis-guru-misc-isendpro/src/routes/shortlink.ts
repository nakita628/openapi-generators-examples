import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ShortlinkRequestSchema, ShortlinkResponseSchema } from '../components'

const t = initTRPC.create()

export const shortlinkRouter = t.router({
  postShortlink: t.procedure
    .input(Schema.toStandardSchemaV1(ShortlinkRequestSchema))
    .output(Schema.toStandardSchemaV1(ShortlinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
