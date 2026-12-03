import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const pirateRouter = t.router({
  getPirateGenerateInsult: t.procedure
    .input(z.object({ limit: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPirateGenerateLoremIpsum: t.procedure
    .input(z.object({ type: z.string().exactOptional(), limit: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPirateGenerateName: t.procedure
    .input(z.object({ variation: z.string().exactOptional(), limit: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPirateTranslate: t.procedure.input(z.object({ text: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
