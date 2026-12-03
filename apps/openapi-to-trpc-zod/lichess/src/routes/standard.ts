import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TablebaseJsonSchema } from '../components'

const t = initTRPC.create()

export const standardRouter = t.router({
  getStandard: t.procedure
    .input(
      z.object({ fen: z.string(), dtc: z.enum(['never', 'auxiliary', 'always']).exactOptional() }),
    )
    .output(TablebaseJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
