import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserSchemaSchema } from '../components'

const t = initTRPC.create()

export const inviteRouter = t.router({
  getInviteTokenValidate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInviteTokenSignup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's username. Must be unique if provided.",
              jsonSchemaExamples: ['Hunter'],
            }),
          ),
          email: Schema.String.annotate({
            description: "The invited user's email address",
            jsonSchemaExamples: ['hunter@example.com'],
          }),
          name: Schema.String.annotate({
            description: "The user's name",
            jsonSchemaExamples: ['Hunter Burgan'],
          }),
          password: Schema.String.annotate({
            description: "The user's password",
            jsonSchemaExamples: ['hunter2'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
