import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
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
            data: Schema.Array(
              Schema.Struct({
                group: Schema.optionalKey(
                  Schema.Struct({ id: Schema.String, name: Schema.String }).annotate({
                    description: 'Event group details',
                  }),
                ),
                id: Schema.String,
                name: Schema.String,
              }).annotate({ description: 'Event details' }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identification: Schema.StructWithRest(
            Schema.Struct({
              account: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    accountId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique identifier for the account in your database',
                      }),
                    ),
                    domain: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The domain associated with the account (e.g. acme-inc.com)',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
                  .annotate({
                    description: 'Account identification requires an accountId, domain or both',
                  }),
              ),
              user: Schema.optionalKey(
                Schema.StructWithRest(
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
                  .annotate({
                    description: 'User identification requires a userId, email or both',
                  }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
            .annotate({ description: 'Event identification requires a user, account or both' }),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.String, Schema.Boolean, Schema.Number]),
            ).annotate({
              description:
                'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            }),
          ),
          name: Schema.String,
          triggeredAt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If left blank this defaults to the current datetime',
            }),
          ),
        }).annotate({ description: 'Event for a user or an account' }),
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
