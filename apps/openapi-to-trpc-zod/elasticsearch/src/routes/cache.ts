import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
  TypesIndicesSchema,
  TypesShardsOperationResponseBaseSchema,
} from '../components'

const t = initTRPC.create()

export const cacheRouter = t.router({
  postCacheClear: t.procedure
    .input(
      z.object({
        index: TypesIndicesSchema.exactOptional(),
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        fielddata: z.boolean().exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        query: z.boolean().exactOptional(),
        request: z.boolean().exactOptional(),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
