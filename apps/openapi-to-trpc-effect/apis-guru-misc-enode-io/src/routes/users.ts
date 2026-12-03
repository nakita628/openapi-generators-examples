import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const usersRouter = t.router({
  deleteUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAuthorization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          forceLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "BCP47 language code - Force the Link UI to prefer the specified language. If omitted, the UI will default to the user's browser default language.",
              jsonSchemaExamples: ['nb-NO'],
            }),
          ),
          linkMultiple: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Allow multiple car vendors to be linked during a single Link session. Automatically disabled if `vendor` is set.',
          }),
          userImage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Full URL to an image that the user would recognize as being their own. This URL is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.',
              jsonSchemaExamples: ['https://cdn.website.example/user/x/profile.jpg'],
            }),
          ),
          userName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The User's first name, full name, or other identifier that the user would recognize as being their own. This name is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.",
              jsonSchemaExamples: ['Ola'],
            }),
          ),
          vendor: Schema.optionalKey(
            Schema.Literals([
              'TESLA',
              'BMW',
              'AUDI',
              'VOLKSWAGEN',
              'HYUNDAI',
              'PEUGEOT',
              'NISSAN',
            ]).annotate({
              description:
                'Automatically skip to the credential input screen for this vendor, skipping the Vendor selection menu.',
              jsonSchemaExamples: ['TESLA'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linkState: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['ZjE2MzMxMGFiYmU4MzcxOTU1ZmRjMTU5NGU2ZmE4YTU3NjViMzIwY2YzNG'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
