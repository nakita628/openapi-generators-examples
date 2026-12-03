import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BrowseParamsObjectSchema } from '../components'

const t = initTRPC.create()

export const browseObjectsRouter = t.router({
  getBrowseObjects: t.procedure
    .input(z.object({ indexName: z.string(), browseParams: BrowseParamsObjectSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
