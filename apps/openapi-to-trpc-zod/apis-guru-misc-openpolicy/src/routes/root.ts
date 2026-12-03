import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { QueryInputSchemaSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(z.object({ pretty: z.boolean().exactOptional(), body: QueryInputSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
