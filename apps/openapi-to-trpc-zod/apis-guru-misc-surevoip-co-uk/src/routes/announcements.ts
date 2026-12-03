import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const announcementsRouter = t.router({
  getAnnouncements: t.procedure
    .output(Paths1GetResponses200ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnnouncements: t.procedure
    .output(
      z.object({
        announcement: z
          .object({
            creation_date: z.string().exactOptional(),
            description: z.string().exactOptional(),
            file_internal: z.string().exactOptional(),
            filename: z.string().exactOptional(),
            id: z.string().exactOptional(),
            size: z.int().exactOptional(),
            src_ip_address: z.string().exactOptional(),
            url: z
              .object({
                download: z.string().exactOptional(),
                href: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
