import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AccountResponseSchema, GetAllAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.optionalKey(
            Schema.Literals(['messenger', 'viber_service_msg', 'whatsapp']),
          ),
          page_number: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          page_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _embedded: Schema.optionalKey(Schema.Array(GetAllAccountResponseSchema)),
          _links: Schema.optionalKey(
            Schema.Struct({
              first: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
              last: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/beta/chatapp-accounts?page_number=4&page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
              next: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/beta/chatapp-accounts?page_number=3&page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
              prev: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
              self: Schema.optionalKey(
                Schema.Struct({
                  href: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                      ],
                    }),
                  ),
                }),
              ),
            }),
          ),
          page_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProviderExternalIdApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.Literals(['messenger', 'viber_service_msg', 'whatsapp']),
          external_id: Schema.String,
          application: Schema.String.annotate({
            description:
              'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
            jsonSchemaExamples: ['applicationId'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProviderExternalIdApplicationsApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.Literals(['messenger', 'viber_service_msg', 'whatsapp']),
          external_id: Schema.String,
          application_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
