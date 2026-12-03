import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListEnvironmentTemplatesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentTemplatesRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironmentTemplates: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListEnvironmentTemplatesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
