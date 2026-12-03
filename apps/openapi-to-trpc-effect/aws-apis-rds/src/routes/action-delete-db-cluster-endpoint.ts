import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteDBClusterEndpointRouter = t.router({
  getActionDeleteDBClusterEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBClusterEndpointIdentifier: Schema.String,
          Action: Schema.Literal('DeleteDBClusterEndpoint'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBClusterEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteDBClusterEndpoint'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
