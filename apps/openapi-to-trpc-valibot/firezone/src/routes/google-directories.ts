import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GoogleDirectoryListResponseSchema, GoogleDirectoryResponseSchema } from '../components'

const t = initTRPC.create()

export const googleDirectoriesRouter = t.router({
  getGoogleDirectories: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(GoogleDirectoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoogleDirectoriesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GoogleDirectoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
