import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const base64Router = t.router({
  getBase64Value: t.procedure
    .input(z.object({ value: z.string().default('SFRUUEJJTiBpcyBhd2Vzb21l') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
