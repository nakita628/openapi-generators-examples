import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListRulesPackagesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListRulesPackagesRouter = t.router({
  postXAmzTargetInspectorServiceListRulesPackages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRulesPackagesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
