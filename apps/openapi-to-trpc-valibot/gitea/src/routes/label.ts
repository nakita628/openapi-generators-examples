import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LabelTemplateSchema } from '../components'

const t = initTRPC.create()

export const labelRouter = t.router({
  getLabelTemplates: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLabelTemplatesName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.array(LabelTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
