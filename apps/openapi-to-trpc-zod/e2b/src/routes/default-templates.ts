import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TemplateSchema } from '../components'

const t = initTRPC.create()

export const defaultTemplatesRouter = t.router({
  getDefaultTemplates: t.procedure.output(z.array(TemplateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
