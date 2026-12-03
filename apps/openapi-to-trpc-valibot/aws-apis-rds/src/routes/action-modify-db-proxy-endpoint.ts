import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBProxyEndpointRouter = t.router({
  getActionModifyDBProxyEndpoint: t.procedure
    .input(
      v.object({
        DBProxyEndpointName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        NewDBProxyEndpointName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
        ),
        VpcSecurityGroupIds: v.optional(v.array(StringSchema)),
        Action: v.literal('ModifyDBProxyEndpoint'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBProxyEndpoint: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyDBProxyEndpoint'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
