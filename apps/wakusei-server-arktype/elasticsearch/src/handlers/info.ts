import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ target: TypesClusterInfoTargetsSchema }))
  .output(
    type({
      cluster_name: TypesNameSchema,
      'http?': NodesTypesHttpSchema,
      'ingest?': NodesTypesIngestSchema,
      'thread_pool?': type({ '[string]': NodesTypesThreadCountSchema }),
      'script?': NodesTypesScriptingSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
