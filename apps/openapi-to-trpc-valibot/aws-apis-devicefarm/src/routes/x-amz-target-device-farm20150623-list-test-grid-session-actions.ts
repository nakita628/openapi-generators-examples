import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeviceFarmArnSchema, ListTestGridSessionActionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListTestGridSessionActionsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListTestGridSessionActions: t.procedure
    .input(
      v.object({
        maxResult: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        sessionArn: v.intersect([
          DeviceFarmArnSchema,
          v.pipe(v.any(), v.description('The ARN of the session to retrieve.')),
        ]),
      }),
    )
    .output(ListTestGridSessionActionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
