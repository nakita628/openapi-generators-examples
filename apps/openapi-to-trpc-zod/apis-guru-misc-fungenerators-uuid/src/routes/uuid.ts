import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const uuidRouter = t.router({
  getUuid: t.procedure.input(z.object({ count: z.int().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUuid: t.procedure.input(z.object({ uuidstr: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUuidVersionVersion: t.procedure
    .input(
      z.object({
        count: z.int().exactOptional(),
        version: z.int(),
        type: z.string().exactOptional(),
        text: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
