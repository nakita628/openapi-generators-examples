import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  InvalidateProjectCacheInputSchema,
  InvalidateProjectCacheOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006InvalidateProjectCacheRouter = t.router({
  postXAmzTargetCodeBuild20161006InvalidateProjectCache: t.procedure
    .input(Schema.toStandardSchemaV1(InvalidateProjectCacheInputSchema))
    .output(Schema.toStandardSchemaV1(InvalidateProjectCacheOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
