import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListBusinessReportSchedulesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListBusinessReportSchedulesRouter = t.router({
  postXAmzTargetAlexaForBusinessListBusinessReportSchedules: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListBusinessReportSchedulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
