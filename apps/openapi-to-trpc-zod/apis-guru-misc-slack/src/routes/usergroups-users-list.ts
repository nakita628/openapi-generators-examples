import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const usergroupsUsersListRouter = t.router({
  getUsergroupsUsersList: t.procedure
    .input(
      z.object({
        token: z.string(),
        include_disabled: z.boolean().exactOptional(),
        usergroup: z.string(),
      }),
    )
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema, users: z.array(DefsUserIdSchema) })
        .meta({ description: 'Schema for successful response from usergroups.users.list method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
