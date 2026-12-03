import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CharityOrgSchema, CharitySearchResponseSchema } from '../components'

const t = initTRPC.create()

export const charityOrgRouter = t.router({
  getCharityOrg: t.procedure
    .input(
      z.object({
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        q: z.string().exactOptional(),
        registration_ids: z.string().exactOptional(),
      }),
    )
    .output(CharitySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharityOrgCharityOrgId: t.procedure
    .input(z.object({ charity_org_id: z.string() }))
    .output(CharityOrgSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
