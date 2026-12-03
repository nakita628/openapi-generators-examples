import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  NodesTypesHttpSchema,
  NodesTypesIngestSchema,
  NodesTypesScriptingSchema,
  NodesTypesThreadCountSchema,
  TypesClusterInfoTargetsSchema,
  TypesNameSchema,
} from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfoTarget: t.procedure
    .input(v.object({ target: TypesClusterInfoTargetsSchema }))
    .output(
      v.object({
        cluster_name: TypesNameSchema,
        http: v.optional(NodesTypesHttpSchema),
        ingest: v.optional(NodesTypesIngestSchema),
        thread_pool: v.optional(v.record(v.string(), NodesTypesThreadCountSchema)),
        script: v.optional(NodesTypesScriptingSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
