import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetVisibleToAllUsersInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceSetVisibleToAllUsersRouter = t.router({
  postXAmzTargetElasticMapReduceSetVisibleToAllUsers: t.procedure
    .input(Schema.toStandardSchemaV1(SetVisibleToAllUsersInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
