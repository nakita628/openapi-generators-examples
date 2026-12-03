import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResourceSchema } from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResourcesServiceServiceId: t.procedure
    .input(v.object({ serviceId: v.string() }))
    .output(v.array(ResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(ResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
