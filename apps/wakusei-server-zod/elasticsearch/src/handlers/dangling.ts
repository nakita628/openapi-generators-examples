import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DanglingIndicesListDanglingIndicesDanglingIndexSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesUuidSchema,
} from '../components'

export const postDanglingIndexUuid = os
  .route({
    method: 'POST',
    path: '/_dangling/{index_uuid}',
    tags: ['indices'],
    summary: 'Import a dangling index',
    description:
      'If Elasticsearch encounters index data that is absent from the current cluster state, those indices are considered to be dangling.\nFor example, this can happen if you delete more than `cluster.indices.tombstones.size` indices while an Elasticsearch node is offline.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    z.object({
      index_uuid: TypesUuidSchema,
      accept_data_loss: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDanglingIndexUuid = os
  .route({
    method: 'DELETE',
    path: '/_dangling/{index_uuid}',
    tags: ['indices'],
    summary: 'Delete a dangling index',
    description:
      'If Elasticsearch encounters index data that is absent from the current cluster state, those indices are considered to be dangling.\nFor example, this can happen if you delete more than `cluster.indices.tombstones.size` indices while an Elasticsearch node is offline.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    z.object({
      index_uuid: TypesUuidSchema,
      accept_data_loss: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDangling = os
  .route({
    method: 'GET',
    path: '/_dangling',
    tags: ['indices'],
    summary: 'Get the dangling indices',
    description:
      'If Elasticsearch encounters index data that is absent from the current cluster state, those indices are considered to be dangling.\nFor example, this can happen if you delete more than `cluster.indices.tombstones.size` indices while an Elasticsearch node is offline.\n\nUse this API to list dangling indices, which you can then import or delete.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .output(
    z.object({ dangling_indices: z.array(DanglingIndicesListDanglingIndicesDanglingIndexSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
