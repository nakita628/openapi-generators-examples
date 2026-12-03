import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPrincipalThingsResponseSchema } from '../components'

const t = initTRPC.create()

export const principalsRouter = t.router({
  getPrincipalsThingsXAmznPrincipal: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListPrincipalThingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
