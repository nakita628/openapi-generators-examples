import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ParserequestSchema } from '../components'

const t = initTRPC.create()

export const parseRouter = t.router({
  postParse: t.procedure
    .input(ParserequestSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
