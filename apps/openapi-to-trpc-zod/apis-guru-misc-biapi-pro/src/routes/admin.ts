import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminJwt: t.procedure
    .output(z.looseObject({}).refine((val) => ['jwt_token', 'payload'].every((key) => key in val)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
