import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSuiteRequestSchema, GetSuiteResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetSuiteRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetSuite: t.procedure
    .input(Schema.toStandardSchemaV1(GetSuiteRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSuiteResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
