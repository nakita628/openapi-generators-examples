import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LabelTemplateSchema } from '../components'

const t = initTRPC.create()

export const labelRouter = t.router({
  getLabelTemplates: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLabelTemplatesName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.array(LabelTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
