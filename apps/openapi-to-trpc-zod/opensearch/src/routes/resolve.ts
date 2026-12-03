import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonNamesSchema,
  CommonStringOrStringArraySchema,
  IndicesResolveIndexResolveIndexAliasItemSchema,
  IndicesResolveIndexResolveIndexDataStreamsItemSchema,
  IndicesResolveIndexResolveIndexItemSchema,
} from '../components'

const t = initTRPC.create()

export const resolveRouter = t.router({
  getResolveIndexName: t.procedure
    .input(
      z.object({
        name: CommonNamesSchema,
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: z.array(IndicesResolveIndexResolveIndexItemSchema),
        aliases: z.array(IndicesResolveIndexResolveIndexAliasItemSchema),
        data_streams: z.array(IndicesResolveIndexResolveIndexDataStreamsItemSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
