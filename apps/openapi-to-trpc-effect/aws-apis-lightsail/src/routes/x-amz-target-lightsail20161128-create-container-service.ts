import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateContainerServiceRequestSchema,
  CreateContainerServiceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateContainerServiceRouter = t.router({
  postXAmzTargetLightsail20161128CreateContainerService: t.procedure
    .input(Schema.toStandardSchemaV1(CreateContainerServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateContainerServiceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
