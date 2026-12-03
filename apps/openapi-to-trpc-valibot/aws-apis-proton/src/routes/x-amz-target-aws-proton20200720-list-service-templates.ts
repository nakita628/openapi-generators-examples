import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListServiceTemplatesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServiceTemplatesRouter = t.router({
  postXAmzTargetAwsProton20200720ListServiceTemplates: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListServiceTemplatesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
