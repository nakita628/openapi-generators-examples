import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ target: TypesClusterInfoTargetsSchema }))
    .output(
      z.object({
        cluster_name: TypesNameSchema,
        http: NodesTypesHttpSchema.exactOptional(),
        ingest: NodesTypesIngestSchema.exactOptional(),
        thread_pool: z.record(z.string(), NodesTypesThreadCountSchema).exactOptional(),
        script: NodesTypesScriptingSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
