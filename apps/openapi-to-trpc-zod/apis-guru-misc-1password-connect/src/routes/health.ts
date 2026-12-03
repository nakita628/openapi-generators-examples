import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ServiceDependencySchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure
    .output(
      z.object({
        dependencies: z.array(ServiceDependencySchema).exactOptional(),
        name: z.string(),
        version: z.string().meta({ description: "The Connect server's version" }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
