import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommonBulkByScrollResponseBaseSchema,
  CommonConflictsSchema,
  CommonDurationSchema,
  CommonIdSchema,
  CommonRefreshSchema,
  CommonScriptSchema,
  CommonSlicesSchema,
  CommonStringOrStringArraySchema,
  CommonTaskIdSchema,
  CommonWaitForActiveShardsSchema,
  CoreReindexDestinationSchema,
  CoreReindexRethrottleReindexNodeSchema,
} from '../components'

const t = initTRPC.create()

export const reindexRouter = t.router({
  postReindex: t.procedure
    .input(
      z.object({
        max_docs: z
          .int32()
          .meta({
            description: 'Maximum number of documents to process. By default, all documents.',
          })
          .exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        requests_per_second: z.float32().default(0).exactOptional(),
        require_alias: z.boolean().exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        slices: CommonSlicesSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        conflicts: CommonConflictsSchema.exactOptional(),
        dest: CoreReindexDestinationSchema,
        script: CommonScriptSchema.exactOptional(),
        size: z.int32().exactOptional(),
      }),
    )
    .output(
      z.xor([
        CommonBulkByScrollResponseBaseSchema,
        z.object({ task: CommonTaskIdSchema.exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReindexTaskIdRethrottle: t.procedure
    .input(
      z.object({
        task_id: CommonIdSchema,
        requests_per_second: z.float32().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ nodes: z.record(z.string(), CoreReindexRethrottleReindexNodeSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
