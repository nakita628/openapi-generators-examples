import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDisksRequestSchema, GetDisksResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDisksRouter = t.router({
  postXAmzTargetLightsail20161128GetDisks: t.procedure
    .input(Schema.toStandardSchemaV1(GetDisksRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDisksResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
