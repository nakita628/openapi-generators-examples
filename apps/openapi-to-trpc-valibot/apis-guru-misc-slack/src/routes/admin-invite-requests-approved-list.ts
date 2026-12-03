import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminInviteRequestsApprovedListRouter = t.router({
  getAdminInviteRequestsApprovedList: t.procedure
    .input(
      v.partial(
        v.object({
          team_id: v.string(),
          cursor: v.string(),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
