import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          avatar_url: Schema.String.annotate({
            description: "URL to the user's avatar on the VCS",
          }),
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the user.',
          }),
          login: Schema.String.annotate({
            description: 'The login information for the user on the VCS.',
          }),
          name: Schema.String.annotate({ description: 'The name of the user.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
