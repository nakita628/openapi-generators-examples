import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResourceWrappedSchema } from '../components'

const t = initTRPC.create()

export const resourcesJsonRouter = t.router({
  getResourcesJson: t.procedure
    .input(v.object({ q: v.string() }))
    .output(v.array(ResourceWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
