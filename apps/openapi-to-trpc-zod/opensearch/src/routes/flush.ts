import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
} from '../components'

const t = initTRPC.create()

export const flushRouter = t.router({
  getFlush: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        force: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        wait_if_ongoing: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlush: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        force: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        wait_if_ongoing: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
