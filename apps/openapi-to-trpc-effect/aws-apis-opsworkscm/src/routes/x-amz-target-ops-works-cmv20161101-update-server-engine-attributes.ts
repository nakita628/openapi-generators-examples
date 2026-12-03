import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateServerEngineAttributesRequestSchema,
  UpdateServerEngineAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateServerEngineAttributesRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateServerEngineAttributesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
