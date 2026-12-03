import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccessTokenSchema,
  DeviceApprovalResponseSchema,
  DeviceResponseSchema,
  IntrospectResponseSchema,
  UserinfoResponseSchema,
} from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2DeviceApprove: t.procedure.output(DeviceApprovalResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth2DeviceUserCode: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth2DeviceValidate: t.procedure
    .input(v.partial(v.object({ user_code: v.string(), client_id: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2DeviceAuthorize: t.procedure.output(DeviceResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth2Introspect: t.procedure.output(IntrospectResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth2Token: t.procedure.output(AccessTokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth2Userinfo: t.procedure.output(UserinfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
