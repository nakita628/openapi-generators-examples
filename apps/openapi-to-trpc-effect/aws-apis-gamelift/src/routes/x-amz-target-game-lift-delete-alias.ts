import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAliasInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteAliasRouter = t.router({
  postXAmzTargetGameLiftDeleteAlias: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAliasInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
