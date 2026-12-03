import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetInstanceAccessDetailsRequestSchema,
  GetInstanceAccessDetailsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstanceAccessDetailsRouter = t.router({
  postXAmzTargetLightsail20161128GetInstanceAccessDetails: t.procedure
    .input(Schema.toStandardSchemaV1(GetInstanceAccessDetailsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetInstanceAccessDetailsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
