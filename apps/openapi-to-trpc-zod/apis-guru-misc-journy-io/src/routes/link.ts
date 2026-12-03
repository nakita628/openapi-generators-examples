import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const linkRouter = t.router({
  postLink: t.procedure
    .input(
      z
        .object({
          deviceId: z.string(),
          identification: z
            .looseObject({
              email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
              userId: z
                .string()
                .meta({ description: 'Unique identifier for the user in your database' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'User identification requires a userId, email or both' }),
        })
        .meta({ description: 'Link web activity to user' }),
    )
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z
          .object({ message: z.string() })
          .meta({ description: 'The message specifies what is done' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
