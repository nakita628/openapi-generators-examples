import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const developersRouter = t.router({
  getDevelopers: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevelopersDeveloperId: t.procedure.input(z.object({ developerId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDevelopersDeveloperId: t.procedure
    .input(
      z.object({
        developerId: z.string(),
        type: z.string().exactOptional(),
        email: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevelopersDeveloperId: t.procedure
    .input(z.object({ developerId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDevelopersDeveloperId: t.procedure
    .input(
      z.object({
        developerId: z.string(),
        type: z.string().exactOptional(),
        email: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
