import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserSchemaSchema } from '../components'

const t = initTRPC.create()

export const inviteRouter = t.router({
  getInviteTokenValidate: t.procedure.input(z.object({ token: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postInviteTokenSignup: t.procedure
    .input(
      z.object({
        token: z.string(),
        username: z
          .string()
          .meta({
            description: "The user's username. Must be unique if provided.",
            examples: ['Hunter'],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: "The invited user's email address",
            examples: ['hunter@example.com'],
          }),
        name: z.string().meta({ description: "The user's name", examples: ['Hunter Burgan'] }),
        password: z.string().meta({ description: "The user's password", examples: ['hunter2'] }),
      }),
    )
    .output(UserSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
