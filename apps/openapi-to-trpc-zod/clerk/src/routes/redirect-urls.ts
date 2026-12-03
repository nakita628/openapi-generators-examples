import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeletedObjectSchema, RedirectURLSchema } from '../components'

const t = initTRPC.create()

export const redirectUrlsRouter = t.router({
  getRedirectUrls: t.procedure
    .input(
      z.object({
        paginated: z.boolean().exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(z.array(RedirectURLSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRedirectUrls: t.procedure
    .input(
      z.object({
        url: z
          .string()
          .meta({
            description:
              'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
          }),
      }),
    )
    .output(RedirectURLSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRedirectUrlsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RedirectURLSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRedirectUrlsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
