import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListServicesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServicesRouter = t.router({
  postXAmzTargetAwsProton20200720ListServices: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListServicesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
