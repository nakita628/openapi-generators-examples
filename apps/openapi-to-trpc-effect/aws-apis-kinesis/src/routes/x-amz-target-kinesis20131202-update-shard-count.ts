import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateShardCountInputSchema, UpdateShardCountOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202UpdateShardCountRouter = t.router({
  postXAmzTargetKinesis20131202UpdateShardCount: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateShardCountInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateShardCountOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
