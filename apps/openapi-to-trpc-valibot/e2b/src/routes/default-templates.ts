import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TemplateSchema } from '../components'

const t = initTRPC.create()

export const defaultTemplatesRouter = t.router({
  getDefaultTemplates: t.procedure.output(v.array(TemplateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
