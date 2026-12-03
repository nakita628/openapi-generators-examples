import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListBusinessReportSchedulesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListBusinessReportSchedulesRouter = t.router({
  postXAmzTargetAlexaForBusinessListBusinessReportSchedules: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListBusinessReportSchedulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
