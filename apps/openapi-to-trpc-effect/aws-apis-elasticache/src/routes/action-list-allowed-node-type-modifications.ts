import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionListAllowedNodeTypeModificationsRouter = t.router({
  getActionListAllowedNodeTypeModifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CacheClusterId: Schema.optionalKey(Schema.String),
          ReplicationGroupId: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ListAllowedNodeTypeModifications'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListAllowedNodeTypeModifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ListAllowedNodeTypeModifications'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
