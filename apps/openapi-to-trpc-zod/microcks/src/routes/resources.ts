import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResourceSchema } from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResourcesName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(ResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesServiceServiceId: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(z.array(ResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
