import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchAspectIdFullsearch: t.procedure
    .input(
      v.object({
        aspectId: v.optional(
          v.picklist([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ]),
          'complete',
        ),
        q: v.optional(v.string(), 'water'),
        s: v.optional(v.string(), '0'),
        e: v.optional(v.pipe(v.number(), v.integer()), 20),
        nFrag: v.optional(v.pipe(v.number(), v.integer()), 5),
        lFrag: v.optional(v.pipe(v.number(), v.integer()), 100),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
