import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormShowSchema, FormsIndexSchema } from '../components'

const t = initTRPC.create()

export const formsRouter = t.router({
  getForms: t.procedure
    .input(v.partial(v.object({ query: v.string() })))
    .output(v.object({ data: v.array(FormsIndexSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormsFormName: t.procedure
    .input(v.object({ form_name: v.string() }))
    .output(v.object({ data: FormShowSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
