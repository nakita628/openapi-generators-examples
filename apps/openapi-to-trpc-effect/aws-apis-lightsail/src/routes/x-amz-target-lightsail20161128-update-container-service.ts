import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateContainerServiceRequestSchema,
  UpdateContainerServiceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateContainerServiceRouter = t.router({
  postXAmzTargetLightsail20161128UpdateContainerService: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateContainerServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateContainerServiceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
