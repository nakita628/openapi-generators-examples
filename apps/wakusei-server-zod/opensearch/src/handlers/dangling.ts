import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonDurationSchema,
  CommonNameSchema,
  CommonStringOrStringArraySchema,
  CommonUuidSchema,
  DanglingIndicesListDanglingIndicesDanglingIndexSchema,
  NodesCommonNodesResponseBaseSchema,
} from '../components'

export const getDangling = os
  .route({ method: 'GET', path: '/_dangling', description: 'Returns all dangling indexes.' })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z.intersection(
      NodesCommonNodesResponseBaseSchema,
      z.object({
        cluster_name: CommonNameSchema.exactOptional(),
        dangling_indices: z.array(DanglingIndicesListDanglingIndicesDanglingIndexSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDanglingIndexUuid = os
  .route({
    method: 'POST',
    path: '/_dangling/{index_uuid}',
    description: 'Imports the specified dangling index.',
    successStatus: 202,
  })
  .input(
    z.object({
      index_uuid: CommonUuidSchema,
      accept_data_loss: z.stringbool(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDanglingIndexUuid = os
  .route({
    method: 'DELETE',
    path: '/_dangling/{index_uuid}',
    description: 'Deletes the specified dangling index.',
    successStatus: 202,
  })
  .input(
    z.object({
      index_uuid: CommonUuidSchema,
      accept_data_loss: z.stringbool(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
