import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1VerificationResult: t.procedure
    .input(
      v.object({
        tran_id: v.string(),
        key: v.string(),
        format: v.optional(v.picklist(['json', 'xml'])),
        otp: v.string(),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VerificationSend: t.procedure
    .input(
      v.object({
        country_code: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xml'])),
        tel: v.string(),
        key: v.string(),
        mesg: v.optional(v.string()),
      }),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
