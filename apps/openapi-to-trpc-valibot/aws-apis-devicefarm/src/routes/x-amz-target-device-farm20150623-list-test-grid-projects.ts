import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTestGridProjectsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListTestGridProjectsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListTestGridProjects: t.procedure
    .input(v.partial(v.object({ maxResult: v.string(), nextToken: v.string() })))
    .output(ListTestGridProjectsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
