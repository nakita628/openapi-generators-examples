import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetActiveNamesRequestSchema, GetActiveNamesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetActiveNamesRouter = t.router({
  postXAmzTargetLightsail20161128GetActiveNames: t.procedure
    .input(Schema.toStandardSchemaV1(GetActiveNamesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetActiveNamesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
