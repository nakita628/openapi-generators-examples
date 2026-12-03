import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const proxyRouter = t.router({
  getProxyAnyPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ anyPath: Schema.String, $ANY_QUERY_PARAMS: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProxyAnyPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          anyPath: Schema.String,
          $ANY_BODY_PARAMS: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProxyAnyPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          anyPath: Schema.String,
          $ANY_BODY_PARAMS: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProxyAnyPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ anyPath: Schema.String, $ANY_QUERY_PARAMS: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProxyAnyPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          anyPath: Schema.String,
          $ANY_BODY_PARAMS: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
