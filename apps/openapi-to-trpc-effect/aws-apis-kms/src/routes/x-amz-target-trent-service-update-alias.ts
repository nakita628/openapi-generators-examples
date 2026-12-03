import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAliasRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceUpdateAliasRouter = t.router({
  postXAmzTargetTrentServiceUpdateAlias: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAliasRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
