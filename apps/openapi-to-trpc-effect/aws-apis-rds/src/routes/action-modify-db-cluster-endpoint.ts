import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBClusterEndpointRouter = t.router({
  getActionModifyDBClusterEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBClusterEndpointIdentifier: Schema.String,
          EndpointType: Schema.optionalKey(Schema.String),
          StaticMembers: Schema.optionalKey(Schema.Array(StringSchema)),
          ExcludedMembers: Schema.optionalKey(Schema.Array(StringSchema)),
          Action: Schema.Literal('ModifyDBClusterEndpoint'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBClusterEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyDBClusterEndpoint'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
