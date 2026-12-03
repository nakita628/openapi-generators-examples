import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const userBadgesJsonRouter = t.router({
  postUserBadgesJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
