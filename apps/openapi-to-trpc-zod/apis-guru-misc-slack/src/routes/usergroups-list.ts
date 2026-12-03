import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

const t = initTRPC.create()

export const usergroupsListRouter = t.router({
  getUsergroupsList: t.procedure
    .input(
      z.object({
        include_users: z.boolean().exactOptional(),
        token: z.string(),
        include_count: z.boolean().exactOptional(),
        include_disabled: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema, usergroups: z.array(ObjsSubteamSchema) })
        .meta({ description: 'Schema for successful response from usergroups.list method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
