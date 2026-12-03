import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  postGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
