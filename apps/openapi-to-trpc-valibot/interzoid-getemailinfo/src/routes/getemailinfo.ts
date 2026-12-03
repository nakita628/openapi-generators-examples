import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getemailinfoRouter = t.router({
  getGetemailinfo: t.procedure
    .input(v.object({ license: v.string(), email: v.string() }))
    .output(
      v.partial(
        v.object({
          Code: v.string(),
          Credits: v.string(),
          Email: v.string(),
          Geolocation: v.string(),
          Info: v.string(),
          IsDisposable: v.string(),
          IsEducational: v.string(),
          IsGeneric: v.string(),
          IsGovernment: v.string(),
          IsOrganizational: v.string(),
          IsVulgar: v.string(),
          Response: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
