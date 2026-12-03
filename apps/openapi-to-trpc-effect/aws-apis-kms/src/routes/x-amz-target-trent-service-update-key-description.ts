import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateKeyDescriptionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceUpdateKeyDescriptionRouter = t.router({
  postXAmzTargetTrentServiceUpdateKeyDescription: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateKeyDescriptionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
