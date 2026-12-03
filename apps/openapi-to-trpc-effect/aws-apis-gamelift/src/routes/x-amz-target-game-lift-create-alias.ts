import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAliasInputSchema, CreateAliasOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateAliasRouter = t.router({
  postXAmzTargetGameLiftCreateAlias: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAliasInputSchema))
    .output(Schema.toStandardSchemaV1(CreateAliasOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
