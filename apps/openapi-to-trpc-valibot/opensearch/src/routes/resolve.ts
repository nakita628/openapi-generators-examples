import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        name: CommonNamesSchema,
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        indices: v.array(IndicesResolveIndexResolveIndexItemSchema),
        aliases: v.array(IndicesResolveIndexResolveIndexAliasItemSchema),
        data_streams: v.array(IndicesResolveIndexResolveIndexDataStreamsItemSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
