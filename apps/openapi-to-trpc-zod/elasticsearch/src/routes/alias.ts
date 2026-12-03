import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IndicesGetAliasTypesIndexAliasesSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesNamesSchema,
} from '../components'

const t = initTRPC.create()

export const aliasRouter = t.router({
  getAliasName: t.procedure
    .input(
      z.object({
        name: TypesNamesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetAliasTypesIndexAliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAliasName: t.procedure
    .input(
      z.object({
        name: TypesNamesSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlias: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetAliasTypesIndexAliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
