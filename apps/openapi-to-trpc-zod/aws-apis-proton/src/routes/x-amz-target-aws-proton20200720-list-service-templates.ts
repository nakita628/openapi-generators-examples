import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListServiceTemplatesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServiceTemplatesRouter = t.router({
  postXAmzTargetAwsProton20200720ListServiceTemplates: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListServiceTemplatesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
