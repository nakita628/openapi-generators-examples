import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiResponseSchema, ScanDefinitionSchema } from '../components'

const t = initTRPC.create()

export const startscanRouter = t.router({
  postStartscan: t.procedure
    .input(Schema.toStandardSchemaV1(ScanDefinitionSchema))
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
