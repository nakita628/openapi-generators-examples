import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserSchemaSchema } from '../components'

const t = initTRPC.create()

export const inviteRouter = t.router({
  getInviteTokenValidate: t.procedure.input(v.object({ token: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postInviteTokenSignup: t.procedure
    .input(
      v.object({
        token: v.string(),
        username: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's username. Must be unique if provided."),
            v.metadata({ examples: ['Hunter'] }),
          ),
        ),
        email: v.pipe(
          v.string(),
          v.description("The invited user's email address"),
          v.metadata({ examples: ['hunter@example.com'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description("The user's name"),
          v.metadata({ examples: ['Hunter Burgan'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description("The user's password"),
          v.metadata({ examples: ['hunter2'] }),
        ),
      }),
    )
    .output(UserSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
