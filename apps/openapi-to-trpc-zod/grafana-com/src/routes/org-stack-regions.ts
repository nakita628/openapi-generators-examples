import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetOrgStackRegions200ResponseSchema } from '../components'

const t = initTRPC.create()

export const orgStackRegionsRouter = t.router({
  getOrgStackRegions: t.procedure
    .input(z.object({ orgId: z.int().exactOptional(), regionSlugOrId: z.string().exactOptional() }))
    .output(GetOrgStackRegions200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
