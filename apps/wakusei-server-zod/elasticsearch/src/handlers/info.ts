import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
