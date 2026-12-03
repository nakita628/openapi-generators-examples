import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OktaDirectoryListResponseSchema, OktaDirectoryResponseSchema } from '../components'

const t = initTRPC.create()

export const oktaDirectoriesRouter = t.router({
  getOktaDirectoriesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(OktaDirectoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOktaDirectories: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(OktaDirectoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
