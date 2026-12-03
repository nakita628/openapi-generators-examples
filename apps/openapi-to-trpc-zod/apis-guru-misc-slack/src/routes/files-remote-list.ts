import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const filesRemoteListRouter = t.router({
  getFilesRemoteList: t.procedure
    .input(
      z.object({
        token: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        ts_from: z.number().exactOptional(),
        ts_to: z.number().exactOptional(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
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
