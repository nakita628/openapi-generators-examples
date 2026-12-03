import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPrincipalThingsResponseSchema } from '../components'

const t = initTRPC.create()

export const principalsRouter = t.router({
  getPrincipalsThingsXAmznPrincipal: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
        }),
      ),
    )
    .output(ListPrincipalThingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
