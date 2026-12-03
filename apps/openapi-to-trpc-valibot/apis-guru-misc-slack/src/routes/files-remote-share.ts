import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const filesRemoteShareRouter = t.router({
  getFilesRemoteShare: t.procedure
    .input(
      v.partial(
        v.object({
          token: v.string(),
          file: v.string(),
          external_id: v.string(),
          channels: v.string(),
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
