import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetAllInputsResponseSchema } from '../components'

const t = initTRPC.create()

export const inputsRouter = t.router({
  getInputs: t.procedure
    .input(z.object({ name: z.string().exactOptional() }))
    .output(GetAllInputsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
