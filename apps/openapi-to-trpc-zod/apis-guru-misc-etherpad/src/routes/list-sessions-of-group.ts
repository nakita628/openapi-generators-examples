import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const listSessionsOfGroupRouter = t.router({
  getListSessionsOfGroup: t.procedure
    .input(z.object({ groupID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            sessions: z
              .array(
                z.object({
                  authorID: z.string().exactOptional(),
                  groupID: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  validUntil: z.int().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListSessionsOfGroup: t.procedure
    .input(z.object({ groupID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            sessions: z
              .array(
                z.object({
                  authorID: z.string().exactOptional(),
                  groupID: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  validUntil: z.int().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
