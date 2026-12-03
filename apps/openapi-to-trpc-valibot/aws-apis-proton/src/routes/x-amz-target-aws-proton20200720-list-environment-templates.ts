import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListEnvironmentTemplatesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentTemplatesRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironmentTemplates: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListEnvironmentTemplatesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
