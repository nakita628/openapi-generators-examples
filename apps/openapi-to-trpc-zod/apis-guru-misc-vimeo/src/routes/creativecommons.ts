import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreativeCommonsSchema } from '../components'

const t = initTRPC.create()

export const creativecommonsRouter = t.router({
  getCreativecommons: t.procedure.output(z.array(CreativeCommonsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
