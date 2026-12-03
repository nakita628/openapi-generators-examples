import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const userRouter = t.router({
  postUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '@id': Schema.optionalKey(
            Schema.String.annotate({ description: "The URL of the user's JSON representation." }),
          ),
          address: Schema.optionalKey(
            Schema.Struct({
              country: Schema.optionalKey(
                Schema.String.annotate({ description: 'Country name component.' }),
              ),
              formatted: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
                }),
              ),
              locality: Schema.optionalKey(
                Schema.String.annotate({ description: 'City or locality component.' }),
              ),
              postal_code: Schema.optionalKey(
                Schema.String.annotate({ description: 'Zip code or postal code component.' }),
              ),
              region: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'State, province, prefecture, or region component.',
                }),
              ),
              street_address: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
                }),
              ),
            }).annotate({ description: "The user's preferred postal address." }),
          ),
          birthdate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's preferred email address." }),
          ),
          email_verified: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "True if the user's e-mail address has been verified; otherwise false.",
            }),
          ),
          family_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's surname(s) or last name(s)." }),
          ),
          gender: Schema.optionalKey(
            Schema.String.annotate({
              description: "The enduser's gender. Possible values are: female, male, and unknown.",
            }),
          ),
          given_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's given name(s) or first name(s)." }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
            }),
          ),
          me: Schema.optionalKey(
            Schema.String.annotate({
              description: "The simplified URL of the user's profile page.",
            }),
          ),
          middle_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's middle name(s)." }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
            }),
          ),
          nickname: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A casual name of the User that may or may not be the same as the given_name.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's generated password." }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's preferred telephone number." }),
          ),
          phone_number_verified: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "True if the enduser's phone number has been verified; otherwise false.",
            }),
          ),
          picture: Schema.optionalKey(
            Schema.String.annotate({ description: "The URL of the user's profile picture." }),
          ),
          preferred_username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A shorthand name by which the user wishes to be referred to at the Relying Party.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.String.annotate({ description: "The URL of the user's profile page." }),
          ),
          sub: Schema.String.annotate({ description: 'Subject - User identifier at the issuer.' }),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's simplified, shortened identifier at the Issuer.",
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
            }),
          ),
          webmail: Schema.optionalKey(
            Schema.String.annotate({
              description: "The URL of user's mailbox in a webmail application.",
            }),
          ),
          website: Schema.optionalKey(
            Schema.String.annotate({ description: "The URL of the user's webpage or blog." }),
          ),
          zoneinfo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              address: {
                country: 'USA',
                formatted: '160 Washington Walk\nSan Francisco 98239',
                locality: 'San Francisco',
                postal_code: '98239',
                street_address: '160 Washington Walk',
              },
              birthdate: '1950-02-10',
              email: 'john.smith.XPKEFHI@mailinator.com',
              email_verified: false,
              family_name: 'Smith',
              gender: 'male',
              given_name: 'John',
              locale: 'en_US',
              name: 'John Smith',
              nickname: 'John',
              password: 'Opha8TV2',
              phone_number: '747-178-7374',
              phone_number_verified: true,
              picture:
                'https://www.gravatar.com/avatar/54c27dd1891df67163ef53616549933f?s=256&d=https://avatars.phantauth.net/ai/male/Vyb8Yrdv.jpg',
              preferred_username: 'jsmith',
              sub: 'john.smith',
              updated_at: 1518220800,
              zoneinfo: 'America/Chicago',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '@id': Schema.optionalKey(
            Schema.String.annotate({ description: "The URL of the user's JSON representation." }),
          ),
          address: Schema.optionalKey(
            Schema.Struct({
              country: Schema.optionalKey(
                Schema.String.annotate({ description: 'Country name component.' }),
              ),
              formatted: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
                }),
              ),
              locality: Schema.optionalKey(
                Schema.String.annotate({ description: 'City or locality component.' }),
              ),
              postal_code: Schema.optionalKey(
                Schema.String.annotate({ description: 'Zip code or postal code component.' }),
              ),
              region: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'State, province, prefecture, or region component.',
                }),
              ),
              street_address: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
                }),
              ),
            }).annotate({ description: "The user's preferred postal address." }),
          ),
          birthdate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's preferred email address." }),
          ),
          email_verified: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "True if the user's e-mail address has been verified; otherwise false.",
            }),
          ),
          family_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's surname(s) or last name(s)." }),
          ),
          gender: Schema.optionalKey(
            Schema.String.annotate({
              description: "The enduser's gender. Possible values are: female, male, and unknown.",
            }),
          ),
          given_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's given name(s) or first name(s)." }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
            }),
          ),
          me: Schema.optionalKey(
            Schema.String.annotate({
              description: "The simplified URL of the user's profile page.",
            }),
          ),
          middle_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's middle name(s)." }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
            }),
          ),
          nickname: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A casual name of the User that may or may not be the same as the given_name.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's generated password." }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's preferred telephone number." }),
          ),
          phone_number_verified: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "True if the enduser's phone number has been verified; otherwise false.",
            }),
          ),
          picture: Schema.optionalKey(
            Schema.String.annotate({ description: "The URL of the user's profile picture." }),
          ),
          preferred_username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A shorthand name by which the user wishes to be referred to at the Relying Party.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.String.annotate({ description: "The URL of the user's profile page." }),
          ),
          sub: Schema.String.annotate({ description: 'Subject - User identifier at the issuer.' }),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's simplified, shortened identifier at the Issuer.",
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
            }),
          ),
          webmail: Schema.optionalKey(
            Schema.String.annotate({
              description: "The URL of user's mailbox in a webmail application.",
            }),
          ),
          website: Schema.optionalKey(
            Schema.String.annotate({ description: "The URL of the user's webpage or blog." }),
          ),
          zoneinfo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUsernameTokenKind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          kind: Schema.Literals([
            "'access'",
            "'refresh'",
            "'authorization'",
            "'id'",
            "'selfie'",
            "'plain'",
          ]),
          scope: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
