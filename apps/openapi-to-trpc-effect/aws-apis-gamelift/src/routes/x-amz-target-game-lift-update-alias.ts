import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAliasInputSchema, UpdateAliasOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateAliasRouter = t.router({
  postXAmzTargetGameLiftUpdateAlias: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAliasInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateAliasOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
