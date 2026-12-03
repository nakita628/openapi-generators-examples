import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResolveRoomRequestSchema, ResolveRoomResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessResolveRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessResolveRoom: t.procedure
    .input(Schema.toStandardSchemaV1(ResolveRoomRequestSchema))
    .output(Schema.toStandardSchemaV1(ResolveRoomResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
