import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelRespSchema } from '../components'

const t = initTRPC.create()

export const getInactiveModelsRouter = t.router({
  getGetInactiveModels: t.procedure
    .input(v.object({ jwt: v.string(), brandName: v.string() }))
    .output(ModelRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
