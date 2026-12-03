import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .output(
      z.object({
        operations: z
          .array(
            z.object({
              limit: z
                .number()
                .meta({ examples: [1000000] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['mock_usage'] })
                .exactOptional(),
              overage: z
                .number()
                .meta({ examples: [0] })
                .exactOptional(),
              usage: z
                .number()
                .meta({ examples: [2382] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        user: z
          .object({
            avatar: z
              .string()
              .meta({
                examples: ['https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6'],
              })
              .exactOptional(),
            email: z
              .string()
              .meta({ examples: ['janedoe@example.com'] })
              .exactOptional(),
            fullName: z
              .string()
              .meta({ examples: ['Jane Doe'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['631643'] })
              .exactOptional(),
            isPublic: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
            username: z
              .string()
              .meta({ examples: ['janedoe'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
