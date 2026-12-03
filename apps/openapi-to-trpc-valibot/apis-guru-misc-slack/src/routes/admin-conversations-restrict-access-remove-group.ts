import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsRestrictAccessRemoveGroupRouter = t.router({
  postAdminConversationsRestrictAccessRemoveGroup: t.procedure
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
