import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminAppsRestrictedListRouter = t.router({
  getAdminAppsRestrictedList: t.procedure
    .input(
      z.object({
        token: z.string(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        team_id: z.string().exactOptional(),
        enterprise_id: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .looseObject({ ok: DefsOkTrueSchema })
        .meta({
          description:
            'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
