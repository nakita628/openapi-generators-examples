import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeviceFarmArnSchema, ListTestGridSessionActionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListTestGridSessionActionsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListTestGridSessionActions: t.procedure
    .input(
      z.object({
        maxResult: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sessionArn: z.intersection(
          DeviceFarmArnSchema,
          z.any().meta({ description: 'The ARN of the session to retrieve.' }),
        ),
      }),
    )
    .output(ListTestGridSessionActionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
