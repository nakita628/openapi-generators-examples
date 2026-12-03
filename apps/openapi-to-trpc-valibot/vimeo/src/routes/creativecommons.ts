import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreativeCommonsSchema } from '../components'

const t = initTRPC.create()

export const creativecommonsRouter = t.router({
  getCreativecommons: t.procedure.output(v.array(CreativeCommonsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
