import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RetireGrantRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceRetireGrantRouter = t.router({
  postXAmzTargetTrentServiceRetireGrant: t.procedure
    .input(Schema.toStandardSchemaV1(RetireGrantRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
