import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdatePrimaryRegionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceUpdatePrimaryRegionRouter = t.router({
  postXAmzTargetTrentServiceUpdatePrimaryRegion: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePrimaryRegionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
