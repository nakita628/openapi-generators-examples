import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListGameServerGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListGameServerGroupsRouter = t.router({
  postXAmzTargetGameLiftListGameServerGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGameServerGroupsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
