import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PackageSearchResultSchema } from '../components'

const t = initTRPC.create()

export const searchperpackageRouter = t.router({
  getSearchperpackage: t.procedure
    .input(
      v.object({
        query: v.string(),
        match_mode: v.optional(v.picklist(['literal', 'regexp']), 'regexp'),
      }),
    )
    .output(v.array(PackageSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
