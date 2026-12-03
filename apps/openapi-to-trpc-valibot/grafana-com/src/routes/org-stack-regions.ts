import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetOrgStackRegions200ResponseSchema } from '../components'

const t = initTRPC.create()

export const orgStackRegionsRouter = t.router({
  getOrgStackRegions: t.procedure
    .input(
      v.partial(v.object({ orgId: v.pipe(v.number(), v.integer()), regionSlugOrId: v.string() })),
    )
    .output(GetOrgStackRegions200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
