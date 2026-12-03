import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetInstancePortStatesRequestSchema,
  GetInstancePortStatesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstancePortStatesRouter = t.router({
  postXAmzTargetLightsail20161128GetInstancePortStates: t.procedure
    .input(Schema.toStandardSchemaV1(GetInstancePortStatesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetInstancePortStatesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
