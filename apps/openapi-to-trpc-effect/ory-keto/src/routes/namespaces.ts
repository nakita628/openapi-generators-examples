import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RelationshipNamespacesSchema } from '../components'

const t = initTRPC.create()

export const namespacesRouter = t.router({
  getNamespaces: t.procedure
    .output(Schema.toStandardSchemaV1(RelationshipNamespacesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
