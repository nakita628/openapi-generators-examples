import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchAspectIdFullsearch: t.procedure
    .input(
      z.object({
        aspectId: z
          .enum([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ])
          .default('complete'),
        q: z.string().default('water'),
        s: z.string().default('0'),
        e: z.int().default(20),
        nFrag: z.int().default(5),
        lFrag: z.int().default(100),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
