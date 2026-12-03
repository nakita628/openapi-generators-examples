import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTestGridProjectsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListTestGridProjectsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListTestGridProjects: t.procedure
    .input(
      z.object({ maxResult: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListTestGridProjectsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
