import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccessTokenSchema,
  DeviceApprovalResponseSchema,
  DeviceResponseSchema,
  IntrospectResponseSchema,
  UserinfoResponseSchema,
} from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2DeviceApprove: t.procedure
    .output(Schema.toStandardSchemaV1(DeviceApprovalResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2DeviceUserCode: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth2DeviceValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_code: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2DeviceAuthorize: t.procedure
    .output(Schema.toStandardSchemaV1(DeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2Introspect: t.procedure
    .output(Schema.toStandardSchemaV1(IntrospectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2Token: t.procedure.output(Schema.toStandardSchemaV1(AccessTokenSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth2Userinfo: t.procedure
    .output(Schema.toStandardSchemaV1(UserinfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
