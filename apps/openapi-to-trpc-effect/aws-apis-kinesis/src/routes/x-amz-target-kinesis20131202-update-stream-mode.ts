import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateStreamModeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202UpdateStreamModeRouter = t.router({
  postXAmzTargetKinesis20131202UpdateStreamMode: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateStreamModeInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
