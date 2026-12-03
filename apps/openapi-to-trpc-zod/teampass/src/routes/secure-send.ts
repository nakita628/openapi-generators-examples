import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(z.array(SecureSendLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecureSendRevoke: t.procedure
    .input(z.object({ id: z.int().min(1).max(2147483647) }))
    .output(SecureSendRevokedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
