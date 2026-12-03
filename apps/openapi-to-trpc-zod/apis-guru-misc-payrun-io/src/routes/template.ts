import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const TemplateRouter = t.router({
  getTemplateDtoDataType: t.procedure
    .input(z.object({ DtoDataType: z.string() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
