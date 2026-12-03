import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetOperationsForResourceRequestSchema,
  GetOperationsForResourceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetOperationsForResourceRouter = t.router({
  postXAmzTargetLightsail20161128GetOperationsForResource: t.procedure
    .input(Schema.toStandardSchemaV1(GetOperationsForResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetOperationsForResourceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
