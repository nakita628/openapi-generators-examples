import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSchemasResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListSchemasRouter = t.router({
  postXAmzTargetAmazonPersonalizeListSchemas: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListSchemasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
