import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const announcementsRouter = t.router({
  getAnnouncements: t.procedure
    .output(Paths1GetResponses200ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnnouncements: t.procedure
    .output(
      v.partial(
        v.object({
          announcement: v.partial(
            v.object({
              creation_date: v.string(),
              description: v.string(),
              file_internal: v.string(),
              filename: v.string(),
              id: v.string(),
              size: v.pipe(v.number(), v.integer()),
              src_ip_address: v.string(),
              url: v.partial(
                v.object({ download: v.string(), href: v.string(), title: v.string() }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
