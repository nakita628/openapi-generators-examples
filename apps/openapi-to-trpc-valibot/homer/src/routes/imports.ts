import { initTRPC, TRPCError } from '@trpc/server'
import { ImportResponseSchema } from '../components'

const t = initTRPC.create()

export const importsRouter = t.router({
  postImportsPcap: t.procedure.output(ImportResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
