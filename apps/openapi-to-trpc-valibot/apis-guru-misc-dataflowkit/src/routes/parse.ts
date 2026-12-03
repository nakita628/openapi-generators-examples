import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ParserequestSchema } from '../components'

const t = initTRPC.create()

export const parseRouter = t.router({
  postParse: t.procedure
    .input(ParserequestSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
