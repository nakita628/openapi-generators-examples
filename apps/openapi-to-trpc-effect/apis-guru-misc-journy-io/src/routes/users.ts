import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const usersRouter = t.router({
  deleteUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        }).annotate({ description: 'Delete a user' }),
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
  postUsersUpsert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          properties: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.NullOr(Schema.String),
                Schema.Boolean,
                Schema.Number,
                Schema.Array(Schema.String),
              ]),
            ).annotate({
              description:
                'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            }),
          ),
        }).annotate({ description: 'Update properties of a user' }),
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
          ...Schema.Struct({
            message: Schema.String.annotate({
              jsonSchemaExamples: ['User will be created or updated'],
            }),
          }).annotate({ description: 'The message specifies what is done' }).fields,
          ...Schema.Struct({
            rejected: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.String).annotate({
                description: 'If validation fails, specifies property name and error description',
                jsonSchemaExamples: [{ created_at: 'Expected a date but found a boolean.' }],
              }),
            ),
          }).annotate({
            description: 'Specifies if any warnings occurred when validating the properties',
          }).fields,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
