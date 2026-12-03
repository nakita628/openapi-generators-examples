import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeletedObjectSchema, RedirectURLSchema } from '../components'

const t = initTRPC.create()

export const redirectUrlsRouter = t.router({
  getRedirectUrls: t.procedure
    .input(
      v.object({
        paginated: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(v.array(RedirectURLSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRedirectUrls: t.procedure
    .input(
      v.object({
        url: v.pipe(
          v.string(),
          v.description(
            'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
          ),
        ),
      }),
    )
    .output(RedirectURLSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRedirectUrlsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RedirectURLSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRedirectUrlsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
