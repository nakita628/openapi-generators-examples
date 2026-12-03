import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResourceWrappedSchema } from '../components'

const t = initTRPC.create()

export const resourcesJsonRouter = t.router({
  getResourcesJson: t.procedure
    .input(z.object({ q: z.string() }))
    .output(z.array(ResourceWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
