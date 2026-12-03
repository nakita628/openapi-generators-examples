import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateGUISessionAccessDetailsRequestSchema,
  CreateGUISessionAccessDetailsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateGUISessionAccessDetailsRouter = t.router({
  postXAmzTargetLightsail20161128CreateGUISessionAccessDetails: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGUISessionAccessDetailsRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateGUISessionAccessDetailsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
