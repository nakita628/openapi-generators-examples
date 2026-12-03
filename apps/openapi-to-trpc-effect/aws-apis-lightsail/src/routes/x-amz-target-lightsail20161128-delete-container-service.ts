import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteContainerServiceRequestSchema,
  DeleteContainerServiceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteContainerServiceRouter = t.router({
  postXAmzTargetLightsail20161128DeleteContainerService: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteContainerServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteContainerServiceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
