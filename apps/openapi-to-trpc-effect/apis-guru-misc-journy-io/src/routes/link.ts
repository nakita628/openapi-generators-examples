import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const linkRouter = t.router({
  postLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          identification: Schema.StructWithRest(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: 'Email address of the user' }),
              ),
              userId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Unique identifier for the user in your database',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
            .annotate({ description: 'User identification requires a userId, email or both' }),
        }).annotate({ description: 'Link web activity to user' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
          }).annotate({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }).fields,
          ...Schema.Struct({ message: Schema.String }).annotate({
            description: 'The message specifies what is done',
          }).fields,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
