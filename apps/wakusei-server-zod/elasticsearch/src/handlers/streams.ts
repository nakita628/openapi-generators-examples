import { os } from '@orpc/server'
import * as z from 'zod'
import {
  StreamsStatusStreamStatusSchema,
  StreamsTypesStreamTypeSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
} from '../components'

export const postStreamsNameDisable = os
  .route({
    method: 'POST',
    path: '/_streams/{name}/_disable',
    tags: ['streams'],
    summary: 'Disable a named stream',
    description:
      'Turn off the named stream feature for this cluster.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    z.object({
      name: StreamsTypesStreamTypeSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStreamsNameEnable = os
  .route({
    method: 'POST',
    path: '/_streams/{name}/_enable',
    tags: ['streams'],
    summary: 'Enable a named stream',
    description:
      'Turn on the named stream feature for this cluster.\n\nNOTE: To protect existing data, this feature can be turned on only if the cluster does not have\nexisting indices or data streams that match the pattern `<name>|<name>.*` for the enabled stream\ntype name. If those indices or data streams exist, a `409 - Conflict` response and error is\nreturned.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    z.object({
      name: StreamsTypesStreamTypeSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStreamsStatus = os
  .route({
    method: 'GET',
    path: '/_streams/status',
    tags: ['streams'],
    summary: 'Get the status of streams',
    description:
      'Get the current status for all types of streams.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
  .output(
    z.object({
      logs: StreamsStatusStreamStatusSchema,
      'logs.otel': StreamsStatusStreamStatusSchema,
      'logs.ecs': StreamsStatusStreamStatusSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
