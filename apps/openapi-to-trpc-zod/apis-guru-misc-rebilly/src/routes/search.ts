import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      z.object({
        sort: z.array(z.string()).exactOptional(),
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(z.array(SearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
