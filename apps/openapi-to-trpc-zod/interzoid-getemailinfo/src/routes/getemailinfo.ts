import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getemailinfoRouter = t.router({
  getGetemailinfo: t.procedure
    .input(z.object({ license: z.string(), email: z.string() }))
    .output(
      z.object({
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        Email: z.string().exactOptional(),
        Geolocation: z.string().exactOptional(),
        Info: z.string().exactOptional(),
        IsDisposable: z.string().exactOptional(),
        IsEducational: z.string().exactOptional(),
        IsGeneric: z.string().exactOptional(),
        IsGovernment: z.string().exactOptional(),
        IsOrganizational: z.string().exactOptional(),
        IsVulgar: z.string().exactOptional(),
        Response: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
