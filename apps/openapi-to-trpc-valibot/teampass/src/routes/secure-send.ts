import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SecureSendCreateBodySchema,
  SecureSendCreatedSchema,
  SecureSendLinkSchema,
  SecureSendPolicySchema,
  SecureSendRevokedSchema,
} from '../components'

const t = initTRPC.create()

export const secureSendRouter = t.router({
  getSecureSendPolicy: t.procedure.output(SecureSendPolicySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSecureSendCreate: t.procedure
    .input(SecureSendCreateBodySchema)
    .output(SecureSendCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecureSendList: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(v.array(SecureSendLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecureSendRevoke: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)) }))
    .output(SecureSendRevokedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
