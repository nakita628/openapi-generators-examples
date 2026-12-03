import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetArn: Schema.String.check(
            Schema.isPattern(/arn:([a-z\d-]+):personalize:.*:.*:.+/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
          }),
          users: Schema.Array(UserSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(10))
            .annotate({ description: 'A list of user data.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
