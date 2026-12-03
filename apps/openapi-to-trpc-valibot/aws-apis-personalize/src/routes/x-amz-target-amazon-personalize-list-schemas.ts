import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListSchemasResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListSchemasRouter = t.router({
  postXAmzTargetAmazonPersonalizeListSchemas: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListSchemasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
