import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PackageSearchResultSchema } from '../components'

const t = initTRPC.create()

export const searchperpackageRouter = t.router({
  getSearchperpackage: t.procedure
    .input(
      z.object({
        query: z.string(),
        match_mode: z.enum(['literal', 'regexp']).default('regexp').exactOptional(),
      }),
    )
    .output(z.array(PackageSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
