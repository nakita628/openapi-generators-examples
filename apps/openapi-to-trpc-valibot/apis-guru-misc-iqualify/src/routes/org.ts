import { initTRPC, TRPCError } from '@trpc/server'
import { OrgResponseSchema } from '../components'

const t = initTRPC.create()

export const orgRouter = t.router({
  getOrg: t.procedure.output(OrgResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
