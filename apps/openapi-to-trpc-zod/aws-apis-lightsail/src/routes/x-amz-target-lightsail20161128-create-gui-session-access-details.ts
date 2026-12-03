import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateGUISessionAccessDetailsRequestSchema,
  CreateGUISessionAccessDetailsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateGUISessionAccessDetailsRouter = t.router({
  postXAmzTargetLightsail20161128CreateGUISessionAccessDetails: t.procedure
    .input(CreateGUISessionAccessDetailsRequestSchema)
    .output(CreateGUISessionAccessDetailsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
