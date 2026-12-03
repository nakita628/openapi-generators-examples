import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const pirateRouter = t.router({
  getPirateGenerateInsult: t.procedure
    .input(v.partial(v.object({ limit: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPirateGenerateLoremIpsum: t.procedure
    .input(v.partial(v.object({ type: v.string(), limit: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPirateGenerateName: t.procedure
    .input(v.partial(v.object({ variation: v.string(), limit: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPirateTranslate: t.procedure.input(v.object({ text: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
