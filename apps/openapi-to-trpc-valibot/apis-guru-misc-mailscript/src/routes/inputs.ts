import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetAllInputsResponseSchema } from '../components'

const t = initTRPC.create()

export const inputsRouter = t.router({
  getInputs: t.procedure
    .input(v.partial(v.object({ name: v.string() })))
    .output(GetAllInputsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
