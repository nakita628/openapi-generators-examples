import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IndicesUpdateAliasesActionSchema,
  IndicesUpdateAliasesIndicesUpdateAliasesResponseBodySchema,
  TypesDurationSchema,
} from '../components'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  postAliases: t.procedure
    .input(
      z.object({
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        actions: z
          .array(IndicesUpdateAliasesActionSchema)
          .meta({ description: 'Actions to perform.' })
          .exactOptional(),
      }),
    )
    .output(IndicesUpdateAliasesIndicesUpdateAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
