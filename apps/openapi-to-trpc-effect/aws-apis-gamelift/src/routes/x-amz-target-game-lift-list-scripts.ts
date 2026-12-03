import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListScriptsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListScriptsRouter = t.router({
  postXAmzTargetGameLiftListScripts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListScriptsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
