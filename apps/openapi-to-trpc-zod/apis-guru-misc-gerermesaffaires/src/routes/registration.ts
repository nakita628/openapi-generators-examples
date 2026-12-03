import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const registrationRouter = t.router({
  getRegistration: t.procedure
    .input(z.object({ Code: z.string().meta({ examples: ['HFIHA'] }) }))
    .output(
      z.xor([
        z.object({
          Message: z
            .string()
            .meta({ examples: ['Contacter Antoine Dupond'] })
            .exactOptional(),
        }),
        z.object({
          url: z
            .string()
            .meta({ examples: ['https://www.google.com'] })
            .exactOptional(),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistration: t.procedure
    .input(
      z.object({
        Code: z
          .string()
          .meta({ examples: ['OJFOA'] })
          .exactOptional(),
        Secret: z
          .string()
          .meta({ examples: [123456] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        Private: z
          .object({
            FolderId: z
              .string()
              .meta({ examples: ['POJFA987EA'] })
              .exactOptional(),
            SpaceId: z
              .string()
              .meta({ examples: ['P1234'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
