import { initTRPC, TRPCError } from '@trpc/server'
import { GetSuiteRequestSchema, GetSuiteResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetSuiteRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetSuite: t.procedure
    .input(GetSuiteRequestSchema)
    .output(GetSuiteResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
