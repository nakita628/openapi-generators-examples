import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  NodesTypesHttpSchema,
  NodesTypesIngestSchema,
  NodesTypesScriptingSchema,
  NodesTypesThreadCountSchema,
  TypesClusterInfoTargetsSchema,
  TypesNameSchema,
} from '../components'

export const getInfoTarget = os
  .route({
    method: 'GET',
    path: '/_info/{target}',
    tags: ['cluster'],
    summary: 'Get cluster subsystem info',
    description:
      'Returns basic information about the cluster.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
