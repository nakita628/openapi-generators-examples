import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TablebaseJsonSchema } from '../components'

const t = initTRPC.create()

export const standardRouter = t.router({
  getStandard: t.procedure
    .input(
      v.object({ fen: v.string(), dtc: v.optional(v.picklist(['never', 'auxiliary', 'always'])) }),
    )
    .output(TablebaseJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
