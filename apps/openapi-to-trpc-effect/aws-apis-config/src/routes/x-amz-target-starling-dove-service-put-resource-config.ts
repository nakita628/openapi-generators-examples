import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutResourceConfigRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServicePutResourceConfig: t.procedure
    .input(Schema.toStandardSchemaV1(PutResourceConfigRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
