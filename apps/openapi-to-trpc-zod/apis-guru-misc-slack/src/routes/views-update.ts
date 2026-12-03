import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const viewsUpdateRouter = t.router({
  getViewsUpdate: t.procedure
    .input(
      z.object({
        view_id: z.string().exactOptional(),
        external_id: z.string().exactOptional(),
        view: z.string().exactOptional(),
        hash: z.string().exactOptional(),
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
