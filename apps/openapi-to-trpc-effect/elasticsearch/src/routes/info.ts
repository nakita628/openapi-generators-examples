import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: TypesClusterInfoTargetsSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_name: TypesNameSchema,
          http: Schema.optionalKey(NodesTypesHttpSchema),
          ingest: Schema.optionalKey(NodesTypesIngestSchema),
          thread_pool: Schema.optionalKey(
            Schema.Record(Schema.String, NodesTypesThreadCountSchema),
          ),
          script: Schema.optionalKey(NodesTypesScriptingSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
