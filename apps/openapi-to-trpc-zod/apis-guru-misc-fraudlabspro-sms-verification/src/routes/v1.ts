import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1VerificationResult: t.procedure
    .input(
      z.object({
        tran_id: z.string(),
        key: z.string(),
        format: z.enum(['json', 'xml']).exactOptional(),
        otp: z.string(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VerificationSend: t.procedure
    .input(
      z.object({
        country_code: z.string().exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
        tel: z.string(),
        key: z.string(),
        mesg: z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
