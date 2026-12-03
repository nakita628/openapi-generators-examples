import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListProjectsResponseSchema } from '../components'

const t = initTRPC.create()

export const projectsPortalIdRouter = t.router({
  getProjectsPortalId: t.procedure
    .input(
      z.object({
        portalId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListProjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
