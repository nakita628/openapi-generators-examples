import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const userRouter = t.router({
  postUser: t.procedure
    .input(
      z
        .object({
          '@id': z
            .string()
            .meta({ description: "The URL of the user's JSON representation." })
            .exactOptional(),
          address: z
            .object({
              country: z.string().meta({ description: 'Country name component.' }).exactOptional(),
              formatted: z
                .string()
                .meta({
                  description:
                    'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
                })
                .exactOptional(),
              locality: z
                .string()
                .meta({ description: 'City or locality component.' })
                .exactOptional(),
              postal_code: z
                .string()
                .meta({ description: 'Zip code or postal code component.' })
                .exactOptional(),
              region: z
                .string()
                .meta({ description: 'State, province, prefecture, or region component.' })
                .exactOptional(),
              street_address: z
                .string()
                .meta({
                  description:
                    'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
                })
                .exactOptional(),
            })
            .meta({ description: "The user's preferred postal address." })
            .exactOptional(),
          birthdate: z
            .string()
            .meta({
              description:
                "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
            })
            .exactOptional(),
          email: z
            .string()
            .meta({ description: "The user's preferred email address." })
            .exactOptional(),
          email_verified: z
            .boolean()
            .meta({
              description: "True if the user's e-mail address has been verified; otherwise false.",
            })
            .exactOptional(),
          family_name: z
            .string()
            .meta({ description: "The user's surname(s) or last name(s)." })
            .exactOptional(),
          gender: z
            .string()
            .meta({
              description: "The enduser's gender. Possible values are: female, male, and unknown.",
            })
            .exactOptional(),
          given_name: z
            .string()
            .meta({ description: "The user's given name(s) or first name(s)." })
            .exactOptional(),
          locale: z
            .string()
            .meta({
              description:
                "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
            })
            .exactOptional(),
          me: z
            .string()
            .meta({ description: "The simplified URL of the user's profile page." })
            .exactOptional(),
          middle_name: z
            .string()
            .meta({ description: "The user's middle name(s)." })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
            })
            .exactOptional(),
          nickname: z
            .string()
            .meta({
              description:
                'A casual name of the User that may or may not be the same as the given_name.',
            })
            .exactOptional(),
          password: z
            .string()
            .meta({ description: "The user's generated password." })
            .exactOptional(),
          phone_number: z
            .string()
            .meta({ description: "The user's preferred telephone number." })
            .exactOptional(),
          phone_number_verified: z
            .boolean()
            .meta({
              description: "True if the enduser's phone number has been verified; otherwise false.",
            })
            .exactOptional(),
          picture: z
            .string()
            .meta({ description: "The URL of the user's profile picture." })
            .exactOptional(),
          preferred_username: z
            .string()
            .meta({
              description:
                'A shorthand name by which the user wishes to be referred to at the Relying Party.',
            })
            .exactOptional(),
          profile: z
            .string()
            .meta({ description: "The URL of the user's profile page." })
            .exactOptional(),
          sub: z.string().meta({ description: 'Subject - User identifier at the issuer.' }),
          uid: z
            .string()
            .meta({ description: "The user's simplified, shortened identifier at the Issuer." })
            .exactOptional(),
          updated_at: z
            .number()
            .meta({
              description:
                "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
            })
            .exactOptional(),
          webmail: z
            .string()
            .meta({ description: "The URL of user's mailbox in a webmail application." })
            .exactOptional(),
          website: z
            .string()
            .meta({ description: "The URL of the user's webpage or blog." })
            .exactOptional(),
          zoneinfo: z
            .string()
            .meta({
              description:
                "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(
      z.object({
        '@id': z
          .string()
          .meta({ description: "The URL of the user's JSON representation." })
          .exactOptional(),
        address: z
          .object({
            country: z.string().meta({ description: 'Country name component.' }).exactOptional(),
            formatted: z
              .string()
              .meta({
                description:
                  'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
              })
              .exactOptional(),
            locality: z
              .string()
              .meta({ description: 'City or locality component.' })
              .exactOptional(),
            postal_code: z
              .string()
              .meta({ description: 'Zip code or postal code component.' })
              .exactOptional(),
            region: z
              .string()
              .meta({ description: 'State, province, prefecture, or region component.' })
              .exactOptional(),
            street_address: z
              .string()
              .meta({
                description:
                  'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
              })
              .exactOptional(),
          })
          .meta({ description: "The user's preferred postal address." })
          .exactOptional(),
        birthdate: z
          .string()
          .meta({
            description:
              "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: "The user's preferred email address." })
          .exactOptional(),
        email_verified: z
          .boolean()
          .meta({
            description: "True if the user's e-mail address has been verified; otherwise false.",
          })
          .exactOptional(),
        family_name: z
          .string()
          .meta({ description: "The user's surname(s) or last name(s)." })
          .exactOptional(),
        gender: z
          .string()
          .meta({
            description: "The enduser's gender. Possible values are: female, male, and unknown.",
          })
          .exactOptional(),
        given_name: z
          .string()
          .meta({ description: "The user's given name(s) or first name(s)." })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
          })
          .exactOptional(),
        me: z
          .string()
          .meta({ description: "The simplified URL of the user's profile page." })
          .exactOptional(),
        middle_name: z.string().meta({ description: "The user's middle name(s)." }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
          })
          .exactOptional(),
        nickname: z
          .string()
          .meta({
            description:
              'A casual name of the User that may or may not be the same as the given_name.',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: "The user's generated password." })
          .exactOptional(),
        phone_number: z
          .string()
          .meta({ description: "The user's preferred telephone number." })
          .exactOptional(),
        phone_number_verified: z
          .boolean()
          .meta({
            description: "True if the enduser's phone number has been verified; otherwise false.",
          })
          .exactOptional(),
        picture: z
          .string()
          .meta({ description: "The URL of the user's profile picture." })
          .exactOptional(),
        preferred_username: z
          .string()
          .meta({
            description:
              'A shorthand name by which the user wishes to be referred to at the Relying Party.',
          })
          .exactOptional(),
        profile: z
          .string()
          .meta({ description: "The URL of the user's profile page." })
          .exactOptional(),
        sub: z.string().meta({ description: 'Subject - User identifier at the issuer.' }),
        uid: z
          .string()
          .meta({ description: "The user's simplified, shortened identifier at the Issuer." })
          .exactOptional(),
        updated_at: z
          .number()
          .meta({
            description:
              "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
          })
          .exactOptional(),
        webmail: z
          .string()
          .meta({ description: "The URL of user's mailbox in a webmail application." })
          .exactOptional(),
        website: z
          .string()
          .meta({ description: "The URL of the user's webpage or blog." })
          .exactOptional(),
        zoneinfo: z
          .string()
          .meta({
            description:
              "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUsernameTokenKind: t.procedure
    .input(
      z.object({
        username: z.string(),
        kind: z.enum(["'access'", "'refresh'", "'authorization'", "'id'", "'selfie'", "'plain'"]),
        scope: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
