import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MissionStickerRequestSchema } from '../components'

const t = initTRPC.create()

export const shopRouter = t.router({
  postShopV3Mission: t.procedure
    .input(Schema.toStandardSchemaV1(MissionStickerRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
