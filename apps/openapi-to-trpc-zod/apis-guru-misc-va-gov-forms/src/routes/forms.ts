import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormShowSchema, FormsIndexSchema } from '../components'

const t = initTRPC.create()

export const formsRouter = t.router({
  getForms: t.procedure
    .input(z.object({ query: z.string().exactOptional() }))
    .output(z.object({ data: z.array(FormsIndexSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormsFormName: t.procedure
    .input(z.object({ form_name: z.string() }))
    .output(z.object({ data: FormShowSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
