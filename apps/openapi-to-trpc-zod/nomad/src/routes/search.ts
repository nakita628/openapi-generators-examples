import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FuzzySearchResponseSchema, SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  postSearch: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        AllowStale: z.boolean().exactOptional(),
        AuthToken: z.string().exactOptional(),
        Context: z.string().exactOptional(),
        Filter: z.string().exactOptional(),
        Headers: z.record(z.string(), z.string()).exactOptional(),
        Namespace: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Params: z.record(z.string(), z.string()).exactOptional(),
        PerPage: z.int32().exactOptional(),
        Prefix: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        Reverse: z.boolean().exactOptional(),
        WaitIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        WaitTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchFuzzy: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        AllowStale: z.boolean().exactOptional(),
        AuthToken: z.string().exactOptional(),
        Context: z.string().exactOptional(),
        Filter: z.string().exactOptional(),
        Headers: z.record(z.string(), z.string()).exactOptional(),
        Namespace: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Params: z.record(z.string(), z.string()).exactOptional(),
        PerPage: z.int32().exactOptional(),
        Prefix: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        Reverse: z.boolean().exactOptional(),
        Text: z.string().exactOptional(),
        WaitIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        WaitTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(FuzzySearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
