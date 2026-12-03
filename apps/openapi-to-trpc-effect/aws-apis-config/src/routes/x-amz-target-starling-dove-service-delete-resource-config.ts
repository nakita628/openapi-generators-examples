import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteResourceConfigRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteResourceConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteResourceConfigRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
