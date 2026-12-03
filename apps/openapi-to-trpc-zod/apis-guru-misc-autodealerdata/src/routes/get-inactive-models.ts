import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelRespSchema } from '../components'

const t = initTRPC.create()

export const getInactiveModelsRouter = t.router({
  getGetInactiveModels: t.procedure
    .input(z.object({ jwt: z.string(), brandName: z.string() }))
    .output(ModelRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
