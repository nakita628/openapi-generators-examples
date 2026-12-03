import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SqlResponseSchema } from '../components'

const t = initTRPC.create()

export const sqlRouter = t.router({
  postSql: t.procedure
    .input(z.object({ raw_response: z.boolean().default(true).exactOptional() }))
    .output(SqlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
