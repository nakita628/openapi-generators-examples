import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3MediaFileId: t.procedure
    .input(
      z.object({
        file_id: z.string().meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
