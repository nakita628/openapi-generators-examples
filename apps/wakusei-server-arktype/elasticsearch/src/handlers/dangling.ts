import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      index_uuid: TypesUuidSchema,
      'accept_data_loss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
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
    type({
      index_uuid: TypesUuidSchema,
      'accept_data_loss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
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
    type({ dangling_indices: type(DanglingIndicesListDanglingIndicesDanglingIndexSchema).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
