import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CharityOrgSchema, CharitySearchResponseSchema } from '../components'

const t = initTRPC.create()

export const charityOrgRouter = t.router({
  getCharityOrg: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.string(),
          offset: v.string(),
          q: v.string(),
          registration_ids: v.string(),
        }),
      ),
    )
    .output(CharitySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharityOrgCharityOrgId: t.procedure
    .input(v.object({ charity_org_id: v.string() }))
    .output(CharityOrgSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
