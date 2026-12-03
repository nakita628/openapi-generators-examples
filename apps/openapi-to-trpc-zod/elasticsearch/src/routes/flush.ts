import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TypesExpandWildcardsSchema, TypesShardsOperationResponseBaseSchema } from '../components'

const t = initTRPC.create()

export const flushRouter = t.router({
  getFlush: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        force: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        wait_if_ongoing: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlush: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        force: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        wait_if_ongoing: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
