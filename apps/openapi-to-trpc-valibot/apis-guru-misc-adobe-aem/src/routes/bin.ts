import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const binRouter = t.router({
  getBinQuerybuilderJson: t.procedure
    .input(
      v.object({
        path: v.string(),
        'p.limit': v.number(),
        '1_property': v.string(),
        '1_property.value': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBinQuerybuilderJson: t.procedure
    .input(
      v.object({
        path: v.string(),
        'p.limit': v.number(),
        '1_property': v.string(),
        '1_property.value': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
