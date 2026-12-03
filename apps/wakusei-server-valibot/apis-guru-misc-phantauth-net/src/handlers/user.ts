import { os } from '@orpc/server'
import * as v from 'valibot'

export const postUser = os
  .route({
    method: 'POST',
    path: '/user',
    tags: ['User'],
    summary: 'Create a User Selfie',
    description:
      'To create a selfie token from the user data, you need an opaqe string token, which contains the encoded user properties sent in the request.\nLater, the selfie token can be used as a login name. In this case, the user data is included in the selfie token, that is, the user properties are taken from the token.\nBy the use of a selfie token, you can use your own user objects during the authentication process.\n\nIts use, however, is limited by its relatively large size (more than 100 characters), which exceeds the maximum size of the user name in several systems.',
  })
  .input(
    v.pipe(
      v.object({
        '@id': v.optional(
          v.pipe(v.string(), v.description("The URL of the user's JSON representation.")),
        ),
        address: v.optional(
          v.pipe(
            v.partial(
              v.object({
                country: v.pipe(v.string(), v.description('Country name component.')),
                formatted: v.pipe(
                  v.string(),
                  v.description(
                    'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
                  ),
                ),
                locality: v.pipe(v.string(), v.description('City or locality component.')),
                postal_code: v.pipe(
                  v.string(),
                  v.description('Zip code or postal code component.'),
                ),
                region: v.pipe(
                  v.string(),
                  v.description('State, province, prefecture, or region component.'),
                ),
                street_address: v.pipe(
                  v.string(),
                  v.description(
                    'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
                  ),
                ),
              }),
            ),
            v.description("The user's preferred postal address."),
          ),
        ),
        birthdate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
            ),
          ),
        ),
        email: v.optional(v.pipe(v.string(), v.description("The user's preferred email address."))),
        email_verified: v.optional(
          v.pipe(
            v.boolean(),
            v.description("True if the user's e-mail address has been verified; otherwise false."),
          ),
        ),
        family_name: v.optional(
          v.pipe(v.string(), v.description("The user's surname(s) or last name(s).")),
        ),
        gender: v.optional(
          v.pipe(
            v.string(),
            v.description("The enduser's gender. Possible values are: female, male, and unknown."),
          ),
        ),
        given_name: v.optional(
          v.pipe(v.string(), v.description("The user's given name(s) or first name(s).")),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
            ),
          ),
        ),
        me: v.optional(
          v.pipe(v.string(), v.description("The simplified URL of the user's profile page.")),
        ),
        middle_name: v.optional(v.pipe(v.string(), v.description("The user's middle name(s)."))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
            ),
          ),
        ),
        nickname: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A casual name of the User that may or may not be the same as the given_name.',
            ),
          ),
        ),
        password: v.optional(v.pipe(v.string(), v.description("The user's generated password."))),
        phone_number: v.optional(
          v.pipe(v.string(), v.description("The user's preferred telephone number.")),
        ),
        phone_number_verified: v.optional(
          v.pipe(
            v.boolean(),
            v.description("True if the enduser's phone number has been verified; otherwise false."),
          ),
        ),
        picture: v.optional(
          v.pipe(v.string(), v.description("The URL of the user's profile picture.")),
        ),
        preferred_username: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A shorthand name by which the user wishes to be referred to at the Relying Party.',
            ),
          ),
        ),
        profile: v.optional(
          v.pipe(v.string(), v.description("The URL of the user's profile page.")),
        ),
        sub: v.pipe(v.string(), v.description('Subject - User identifier at the issuer.')),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's simplified, shortened identifier at the Issuer."),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
            ),
          ),
        ),
        webmail: v.optional(
          v.pipe(v.string(), v.description("The URL of user's mailbox in a webmail application.")),
        ),
        website: v.optional(
          v.pipe(v.string(), v.description("The URL of the user's webpage or blog.")),
        ),
        zoneinfo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
            ),
          ),
        ),
      }),
      v.metadata({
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
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUsername = os
  .route({
    method: 'GET',
    path: '/user/{username}',
    tags: ['User'],
    summary: 'Get a User',
    description:
      'Use this endpoint to generate a random user. The user is generated in a deterministic way, on the bases of the user name given as a path parameter.\nIn the case of identical user names, the endpoint will generate the same user object. The properties of the generated user object are randomly generated on the basis of the user name.\nIn lack of a user name, all calls generate a different user object to the randomly generated user name.\n\nBy providing an email address as the `username` parameter, you can customize the user picture by the use of the gravatar associated with the email address.\n\nIf the `username` parameter contains at least one dot (`.`) or space (` `) character, the whole name is produced from the parameter, rather than being generated.\nIn this case, these cahracters play the role of separator between the units of the full name (family name, given name).`\n\nThe result is always a user object. If you want to generate multiple users in one single step, you can do it by the use of *Team* generation.\nThe members of a team are users randomly generated from the team name.',
  })
  .input(v.object({ username: v.string() }))
  .output(
    v.object({
      '@id': v.optional(
        v.pipe(v.string(), v.description("The URL of the user's JSON representation.")),
      ),
      address: v.optional(
        v.pipe(
          v.partial(
            v.object({
              country: v.pipe(v.string(), v.description('Country name component.')),
              formatted: v.pipe(
                v.string(),
                v.description(
                  'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
                ),
              ),
              locality: v.pipe(v.string(), v.description('City or locality component.')),
              postal_code: v.pipe(v.string(), v.description('Zip code or postal code component.')),
              region: v.pipe(
                v.string(),
                v.description('State, province, prefecture, or region component.'),
              ),
              street_address: v.pipe(
                v.string(),
                v.description(
                  'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
                ),
              ),
            }),
          ),
          v.description("The user's preferred postal address."),
        ),
      ),
      birthdate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
          ),
        ),
      ),
      email: v.optional(v.pipe(v.string(), v.description("The user's preferred email address."))),
      email_verified: v.optional(
        v.pipe(
          v.boolean(),
          v.description("True if the user's e-mail address has been verified; otherwise false."),
        ),
      ),
      family_name: v.optional(
        v.pipe(v.string(), v.description("The user's surname(s) or last name(s).")),
      ),
      gender: v.optional(
        v.pipe(
          v.string(),
          v.description("The enduser's gender. Possible values are: female, male, and unknown."),
        ),
      ),
      given_name: v.optional(
        v.pipe(v.string(), v.description("The user's given name(s) or first name(s).")),
      ),
      locale: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
          ),
        ),
      ),
      me: v.optional(
        v.pipe(v.string(), v.description("The simplified URL of the user's profile page.")),
      ),
      middle_name: v.optional(v.pipe(v.string(), v.description("The user's middle name(s)."))),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
          ),
        ),
      ),
      nickname: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A casual name of the User that may or may not be the same as the given_name.',
          ),
        ),
      ),
      password: v.optional(v.pipe(v.string(), v.description("The user's generated password."))),
      phone_number: v.optional(
        v.pipe(v.string(), v.description("The user's preferred telephone number.")),
      ),
      phone_number_verified: v.optional(
        v.pipe(
          v.boolean(),
          v.description("True if the enduser's phone number has been verified; otherwise false."),
        ),
      ),
      picture: v.optional(
        v.pipe(v.string(), v.description("The URL of the user's profile picture.")),
      ),
      preferred_username: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A shorthand name by which the user wishes to be referred to at the Relying Party.',
          ),
        ),
      ),
      profile: v.optional(v.pipe(v.string(), v.description("The URL of the user's profile page."))),
      sub: v.pipe(v.string(), v.description('Subject - User identifier at the issuer.')),
      uid: v.optional(
        v.pipe(
          v.string(),
          v.description("The user's simplified, shortened identifier at the Issuer."),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.number(),
          v.description(
            "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
          ),
        ),
      ),
      webmail: v.optional(
        v.pipe(v.string(), v.description("The URL of user's mailbox in a webmail application.")),
      ),
      website: v.optional(
        v.pipe(v.string(), v.description("The URL of the user's webpage or blog.")),
      ),
      zoneinfo: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUsernameTokenKind = os
  .route({
    method: 'GET',
    path: '/user/{username}/token/{kind}',
    tags: ['User'],
    summary: 'Get a User Token',
    description:
      'It is used to generate OpenID Connect tokens as path parameters to a user of a given name.\n\nThis method is mainly used in the testing process, when, for example, the token received from the normal authenticaton flow is not available to the test code.\nGenerating an access token, for example, will let you avoid authentication, and immediately call an operation requiring the access token.',
  })
  .input(
    v.object({
      username: v.string(),
      kind: v.picklist(["'access'", "'refresh'", "'authorization'", "'id'", "'selfie'", "'plain'"]),
      scope: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
