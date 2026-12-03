import { initTRPC, TRPCError } from '@trpc/server'
import { RelationshipNamespacesSchema } from '../components'

const t = initTRPC.create()

export const namespacesRouter = t.router({
  getNamespaces: t.procedure.output(RelationshipNamespacesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
