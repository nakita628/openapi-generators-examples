import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ServiceDependencySchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure
    .output(
      v.object({
        dependencies: v.optional(v.array(ServiceDependencySchema)),
        name: v.string(),
        version: v.pipe(v.string(), v.description("The Connect server's version")),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
