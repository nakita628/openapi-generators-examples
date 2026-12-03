import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IndicesUpdateAliasesActionSchema,
  IndicesUpdateAliasesIndicesUpdateAliasesResponseBodySchema,
  TypesDurationSchema,
} from '../components'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  postAliases: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        actions: v.optional(
          v.pipe(v.array(IndicesUpdateAliasesActionSchema), v.description('Actions to perform.')),
        ),
      }),
    )
    .output(IndicesUpdateAliasesIndicesUpdateAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
