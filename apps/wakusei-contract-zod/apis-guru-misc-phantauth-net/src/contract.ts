import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postClient: oc
    .route({
      method: 'POST',
      path: '/client',
      tags: ['Client'],
      summary: 'Create a Client Selfie',
      description:
        'To create a selfie token from the client data, you need an opaqe string token, which contains the encoded client properties sent in the request.\nLater, the selfie token can be used as a client ID. In this case, the client data is included in the selfie token, that is, the client properties are taken from the token.\nBy the use of a selfie token, you can use your own client objects in the authentication process.',
    })
    .input(
      z
        .object({
          '@id': z
            .string()
            .meta({ description: "URL of the Client's JSON representation." })
            .exactOptional(),
          client_id: z.string().meta({ description: 'OAuth 2.0 client identifier string.' }),
          client_name: z
            .string()
            .meta({
              description:
                'Human-readable string name of the client to be presented to the end-user during authorization.',
            })
            .exactOptional(),
          client_secret: z
            .string()
            .meta({ description: 'OAuth 2.0 client secret string. ' })
            .exactOptional(),
          client_uri: z
            .string()
            .meta({
              description: 'URL string of a web page providing information about the client.',
            })
            .exactOptional(),
          contacts: z
            .array(z.any())
            .meta({
              description:
                'Array of strings representing ways to contact people responsible for this client, typically email addresses.',
            })
            .exactOptional(),
          grant_types: z
            .array(z.any())
            .meta({
              description:
                'Array of OAuth 2.0 grant type strings that the client can use at the token endpoint.',
            })
            .exactOptional(),
          jwks: z
            .array(z.any())
            .meta({
              description:
                "Client's JSON Web Key Set [RFC7517] document value, which contains the client's public keys.  The value of this field MUST be a JSON object containing a valid JWK Set.",
            })
            .exactOptional(),
          jwks_uri: z
            .string()
            .meta({
              description:
                "URL string referencing the client's JSON Web Key (JWK) Set [RFC7517] document, which contains the client's public keys.",
            })
            .exactOptional(),
          logo_email: z
            .string()
            .meta({ description: 'An email address used to generate a gravatar.com logo_uri.' })
            .exactOptional(),
          logo_uri: z
            .string()
            .meta({ description: 'URL string that references a logo for the client.' })
            .exactOptional(),
          policy_uri: z
            .string()
            .meta({
              description:
                'URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
            })
            .exactOptional(),
          redirect_uris: z
            .array(z.any())
            .meta({
              description:
                'Array of redirection URI strings for use in redirect-based flows such as the authorization code and implicit flows.',
            })
            .exactOptional(),
          response_types: z
            .array(z.any())
            .meta({
              description:
                'Array of the OAuth 2.0 response type strings that the client can use at the authorization endpoint.',
            })
            .exactOptional(),
          scope: z
            .string()
            .meta({
              description:
                'String containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
            })
            .exactOptional(),
          software_id: z
            .string()
            .meta({
              description:
                'A unique identifier string (e.g., a Universally Unique Identifier (UUID)) assigned by the client developer or software publisher used by registration endpoints to identify the client software to be dynamically registered.',
            })
            .exactOptional(),
          software_version: z
            .string()
            .meta({
              description:
                'A version identifier string for the client software identified by software_id.',
            })
            .exactOptional(),
          token_endpoint_auth_method: z
            .string()
            .meta({
              description:
                'String indicator of the requested authentication method for the token endpoint.',
            })
            .exactOptional(),
          tos_uri: z
            .string()
            .meta({
              description:
                'URL string that points to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              client_id: 'magic.toolbox',
              client_name: 'Magic Toolbox',
              client_secret: 'O68dVlLk',
              logo_email: 'magic.toolbox.OUUWE4A@mailinator.com',
              logo_uri:
                'https://www.gravatar.com/avatar/23a9c0277d8e4062b01f1097037f0d5b?s=256&d=https%3A%2F%2Favatars.phantauth.net%2Ficon%2F9b68RVeE.png',
              policy_uri: 'https://phantauth.net/client/magic.toolbox/policy',
              software_id: 'igG6Jgx7mfzPdjhBvHvqRQ',
              software_version: '3.8.0',
              tos_uri: 'https://phantauth.net/client/magic.toolbox/tos',
            },
          ],
        }),
    ),
  getClientClientId: oc
    .route({
      method: 'GET',
      path: '/client/{client_id}',
      tags: ['Client'],
      summary: 'Get a Client',
      description:
        'Use this endpoint to generate a random client. The client is generated in a deterministic way, on the bases of the client ID given as a path parameter.\nIn the case of identical client IDs, the endpoint will generate the same client object. The properties of the generated client object are randomly generated on the basis of the client ID.\nIn lack of a client ID, all calls generate a different client object to the randomly generated client ID.\n\nBy providing an email address as the `client_id` parameter, you can customize the client logo by the use of the gravatar associated with the email address.\n\nIf the `client_id` parameter contains minimum one dot (`.`) or space (` `) character, the client_name is produced from the parameter, rather than being generated.`\n\nThe result is always a client object. If you want to generate multiple clients in one single step, you can do it by the use of *Fleet* generation.\nThe members of a fleet are clients randomly generated from the fleet name.',
    })
    .input(z.object({ client_id: z.string() }))
    .output(
      z.object({
        '@id': z
          .string()
          .meta({ description: "URL of the Client's JSON representation." })
          .exactOptional(),
        client_id: z.string().meta({ description: 'OAuth 2.0 client identifier string.' }),
        client_name: z
          .string()
          .meta({
            description:
              'Human-readable string name of the client to be presented to the end-user during authorization.',
          })
          .exactOptional(),
        client_secret: z
          .string()
          .meta({ description: 'OAuth 2.0 client secret string. ' })
          .exactOptional(),
        client_uri: z
          .string()
          .meta({ description: 'URL string of a web page providing information about the client.' })
          .exactOptional(),
        contacts: z
          .array(z.any())
          .meta({
            description:
              'Array of strings representing ways to contact people responsible for this client, typically email addresses.',
          })
          .exactOptional(),
        grant_types: z
          .array(z.any())
          .meta({
            description:
              'Array of OAuth 2.0 grant type strings that the client can use at the token endpoint.',
          })
          .exactOptional(),
        jwks: z
          .array(z.any())
          .meta({
            description:
              "Client's JSON Web Key Set [RFC7517] document value, which contains the client's public keys.  The value of this field MUST be a JSON object containing a valid JWK Set.",
          })
          .exactOptional(),
        jwks_uri: z
          .string()
          .meta({
            description:
              "URL string referencing the client's JSON Web Key (JWK) Set [RFC7517] document, which contains the client's public keys.",
          })
          .exactOptional(),
        logo_email: z
          .string()
          .meta({ description: 'An email address used to generate a gravatar.com logo_uri.' })
          .exactOptional(),
        logo_uri: z
          .string()
          .meta({ description: 'URL string that references a logo for the client.' })
          .exactOptional(),
        policy_uri: z
          .string()
          .meta({
            description:
              'URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
          })
          .exactOptional(),
        redirect_uris: z
          .array(z.any())
          .meta({
            description:
              'Array of redirection URI strings for use in redirect-based flows such as the authorization code and implicit flows.',
          })
          .exactOptional(),
        response_types: z
          .array(z.any())
          .meta({
            description:
              'Array of the OAuth 2.0 response type strings that the client can use at the authorization endpoint.',
          })
          .exactOptional(),
        scope: z
          .string()
          .meta({
            description:
              'String containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
          })
          .exactOptional(),
        software_id: z
          .string()
          .meta({
            description:
              'A unique identifier string (e.g., a Universally Unique Identifier (UUID)) assigned by the client developer or software publisher used by registration endpoints to identify the client software to be dynamically registered.',
          })
          .exactOptional(),
        software_version: z
          .string()
          .meta({
            description:
              'A version identifier string for the client software identified by software_id.',
          })
          .exactOptional(),
        token_endpoint_auth_method: z
          .string()
          .meta({
            description:
              'String indicator of the requested authentication method for the token endpoint.',
          })
          .exactOptional(),
        tos_uri: z
          .string()
          .meta({
            description:
              'URL string that points to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
          })
          .exactOptional(),
      }),
    ),
  getClientClientIdTokenKind: oc
    .route({
      method: 'GET',
      path: '/client/{client_id}/token/{kind}',
      tags: ['Client'],
      summary: 'Get a Client Token',
      description:
        'It is used to generate a OpenID Connect token as a path parameter to a client of a given client ID.\n\nIt is primarily used for testing purposes, when, for example, the token from the standard authentication flow is not available to the test code.',
    })
    .input(
      z.object({ client_id: z.string(), kind: z.enum(["'registration'", "'selfie'", "'plain'"]) }),
    ),
  getDomainDomainname: oc
    .route({
      method: 'GET',
      path: '/domain/{domainname}',
      tags: ['Domain'],
      summary: 'Get a Domain',
      description:
        "This endpoint allows you to get the data of a given PhantAuth domain. To use the PhantAuth services, you don't need this endpoint.\nIt is, therefore, mainly used for debug/diagnostic purposes in tenant customization.\n\nDomainname is the fully qualified DNS name of the domain you get (e.g. *phantauth.net* or *phantauth.cf*).",
    })
    .input(z.object({ domainname: z.string() }))
    .output(
      z.object({
        '@id': z
          .string()
          .meta({ description: "The URL of the domain's JSON representation." })
          .exactOptional(),
        logo: z
          .string()
          .meta({
            description:
              'The URL of the domain logo. The image from this address is displayed on the webpage of the domain.',
          })
          .exactOptional(),
        members: z
          .array(z.any())
          .meta({ description: 'The tenants included in a domain.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The displayed domain name.' }).exactOptional(),
        profile: z
          .string()
          .meta({ description: "The URL of the domain's webpage." })
          .exactOptional(),
        sub: z
          .string()
          .meta({ description: 'The fully qualified DNS name of the domain (e.g. phantauth.net).' })
          .exactOptional(),
      }),
    ),
  getFleetFleetname: oc
    .route({
      method: 'GET',
      path: '/fleet/{fleetname}',
      tags: ['Fleet'],
      summary: 'Get a Fleet',
      description:
        'Use this endpoint to generate a random group of clients. The feleet is generated in a deterministic way, on the basis of a fleet name given as a path parameter.\nIn the case of identical fleet names, the endpoint will generate the same fleet object. The properties of the generated fleet object are randomly generated on the basis of the fleet name.\nIn lack of a fleet name, all calls generate a different fleet object to the randomly generated fleet name.',
    })
    .input(z.object({ fleetname: z.string() }))
    .output(
      z.object({
        '@id': z
          .string()
          .meta({ description: "URL of the Fleet's JSON representation." })
          .exactOptional(),
        logo: z
          .string()
          .meta({
            description:
              'The URL of the fleet logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
          })
          .exactOptional(),
        logo_email: z
          .string()
          .meta({
            description:
              'The email address of the fleet, either generated or provided in the `sub` property. The fleet logo can be customized by the use of the gravater associated with this email address.',
          })
          .exactOptional(),
        members: z
          .array(z.any())
          .meta({ description: 'The client objects included in a fleet.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The displayed fleet name.' }).exactOptional(),
        profile: z.string().meta({ description: 'The URL of the Fleet profile.' }).exactOptional(),
        sub: z
          .string()
          .meta({
            description:
              'The name or email address of a given fleet. The fleet properties and fleet members are generated from this name. If provide an email address, you can customize the fleet logo by the use of the gravatar associated with the email address.',
          }),
      }),
    ),
  getTeamTeamname: oc
    .route({
      method: 'GET',
      path: '/team/{teamname}',
      tags: ['Team'],
      summary: 'Get a Team',
      description:
        'Use this endpoint to generate a random group of users. The team is generated in a deterministic way, on the basis of the team name given as the path parameter.\nIn the case of identical team names, the endpoint will generate the same team object. The properties of the generated team object are randomly generated on the basis of the team name.\nIn lack of a team name, all calls generate a different team object to the randomly generated team name.',
    })
    .input(z.object({ teamname: z.string() }))
    .output(
      z.object({
        '@id': z
          .string()
          .meta({ description: "URL of the Teams's JSON representation." })
          .exactOptional(),
        logo: z
          .string()
          .meta({
            description:
              'The URL of the team logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
          })
          .exactOptional(),
        logo_email: z
          .string()
          .meta({
            description:
              'The email address of the team, either generated or provided in the `sub` property. The team logo can be customized by the use of the gravater associated with this email address.',
          })
          .exactOptional(),
        members: z
          .array(z.any())
          .meta({ description: 'The user objects that generate a team member.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The displayed team name.' }).exactOptional(),
        profile: z.string().meta({ description: 'The URL of the Team profile.' }).exactOptional(),
        sub: z
          .string()
          .meta({
            description:
              'The name or email address of a given team. The team properties and team members are generated from this name. If you provide an email address, you can customize the team logo by the use of the gravatar associated with the email address.',
          }),
      }),
    ),
  getTenantTenantname: oc
    .route({
      method: 'GET',
      path: '/tenant/{tenantname}',
      tags: ['Tenant'],
      summary: 'Get a Tenant',
      description:
        "This endpoint allows you to get the data of a given PhantAuth tenant. To use the PhantAuth services, you don't need this endpoint.\nIt is, therefore, mainly used for debug/diagnostic purposes in tenant customization.\n\nTenantname is the name of the full DNS domain of the tenant you get.\nIn the case of an official and shared tenant (phantauth.net and phantauth.cf DNS domains), the DNS domain can be omitted (e.g. *default* or *faker*).",
    })
    .input(z.object({ tenantname: z.string() }))
    .output(
      z.object({
        '@id': z
          .string()
          .meta({ description: "The URL of the tenant's JSON representation." })
          .exactOptional(),
        about: z
          .string()
          .meta({
            description:
              'A detailed description of the tenant. If it takes the value of an URL, the description is downloaded from the given URL, otherwise the value it takes is the description itself. Markdown formatting can be used in the description.',
          })
          .exactOptional(),
        attribution: z
          .string()
          .meta({
            description:
              'The attribution of the external data source or random user generator. Its value can have markdown formatting, that is, the external source can contain highlights and links.',
          })
          .exactOptional(),
        depot: z
          .string()
          .meta({
            description:
              "It defines the place of the CSV file containing the resource data in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the type of the object to be generated (user, team) in the `kind` parameter.\n\nThe first line of the CSV file contains the resource property names, the following lines, on the other hand, contain the relevant data.\nIn the case of nested properties, a '.' character separates the elements of the property name (e.g. address.formatted).",
          })
          .exactOptional(),
        depots: z
          .array(z.any())
          .meta({
            description: 'A list of resource types supported by the external CSV set in `depot`.',
          })
          .exactOptional(),
        domain: z
          .boolean()
          .meta({
            description:
              'True in the case of a domain tenant collecting several tenants, otherwise false.',
          })
          .exactOptional(),
        factories: z
          .array(z.any())
          .meta({
            description:
              'A list of resource types supported by the external generator set in `factory`.',
          })
          .exactOptional(),
        factory: z
          .string()
          .meta({
            description:
              'The address of the custom random resource generator (user, team) in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the type of the object to be generated (user, team) in the `kind` parameter, and the identifier of the object to be generated in the `name` parameter.',
          })
          .exactOptional(),
        favicon: z
          .string()
          .meta({
            description:
              "The URL of the tenant favicon. The image from this address appears as a shortcut icon in the browser when a user visits the tenant's webpages.",
          })
          .exactOptional(),
        issuer: z
          .string()
          .meta({
            description:
              'The URL of the tenant OpenID Connect issuer. This value allows you to get, for example, the [OpenID Provider Metadata](https://openid.net/specs/openid-connect-discovery-1_0.html#ProviderMetadata).\nAs a webpage, it contains information on the use if the given tenant.',
          }),
        logo: z
          .string()
          .meta({
            description:
              "The URL of the tenant logo. The image from this address appears in the address bar of the tenant's webpages and the pages that contain the list of available tenants.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "The displayed tenant name. In lack of such name, the DNS name of the tenant is displayed in the address bar of the tenant's webpages.",
          })
          .exactOptional(),
        script: z
          .string()
          .meta({
            description:
              'The URL of a custom JavaScript file can be automatically inserted in the login.html, consent.html, és test.html pages.',
          })
          .exactOptional(),
        sheet: z
          .string()
          .meta({
            description:
              "It is used to give the identifyer of a public Google Sheet document. The first line of the table contains the user property names, the following lines, on the other hand, contain the relevant data.\nIn the case of nested properties, a '.' character separates the elements of the property name (e.g. address.formatted).",
          })
          .exactOptional(),
        sub: z
          .string()
          .meta({
            description:
              'The fully qualified DNS domain name of the tenant. In the case of official and shared tenants (phantauth.net and phantauth.cf DNS domain), the DNS domain can be omitted (e.g. *default* or *faker*).',
          }),
        subtenant: z
          .boolean()
          .meta({
            description:
              'True in the case of a tenant referred to in a domain tenant, otherwise false.',
          })
          .exactOptional(),
        summary: z
          .string()
          .meta({
            description:
              "A one-line description, the watchword of the tenant. It appears on the tenant's startup page and the pages that contain the list of available tenants. It takes the valua of an unformatted text.",
          })
          .exactOptional(),
        template: z
          .string()
          .meta({
            description:
              'It defines the place of the templates of the HTML pages of the tenant in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the page name in a `resource` parameter. By default, it takes the following value: `https://default.phantauth.net{/resource}`.',
          })
          .exactOptional(),
        theme: z
          .string()
          .meta({
            description:
              "The URL of the CSS style sheet used for the tenant's webpages.\nThe default webpage templates were created by the use of the Bootstrap library, therefore, the Bootstrap CSS URL has to be provided when such a webpage is used.",
          })
          .exactOptional(),
        userinfo: z.string().exactOptional(),
        website: z
          .string()
          .meta({
            description:
              "The website address associated with the tenant. If a tenant doesn't have a website, its value is identical with that of the `issuer` property.",
          })
          .exactOptional(),
      }),
    ),
  postUser: oc
    .route({
      method: 'POST',
      path: '/user',
      tags: ['User'],
      summary: 'Create a User Selfie',
      description:
        'To create a selfie token from the user data, you need an opaqe string token, which contains the encoded user properties sent in the request.\nLater, the selfie token can be used as a login name. In this case, the user data is included in the selfie token, that is, the user properties are taken from the token.\nBy the use of a selfie token, you can use your own user objects during the authentication process.\n\nIts use, however, is limited by its relatively large size (more than 100 characters), which exceeds the maximum size of the user name in several systems.',
    })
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
    ),
  getUserUsername: oc
    .route({
      method: 'GET',
      path: '/user/{username}',
      tags: ['User'],
      summary: 'Get a User',
      description:
        'Use this endpoint to generate a random user. The user is generated in a deterministic way, on the bases of the user name given as a path parameter.\nIn the case of identical user names, the endpoint will generate the same user object. The properties of the generated user object are randomly generated on the basis of the user name.\nIn lack of a user name, all calls generate a different user object to the randomly generated user name.\n\nBy providing an email address as the `username` parameter, you can customize the user picture by the use of the gravatar associated with the email address.\n\nIf the `username` parameter contains at least one dot (`.`) or space (` `) character, the whole name is produced from the parameter, rather than being generated.\nIn this case, these cahracters play the role of separator between the units of the full name (family name, given name).`\n\nThe result is always a user object. If you want to generate multiple users in one single step, you can do it by the use of *Team* generation.\nThe members of a team are users randomly generated from the team name.',
    })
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
    ),
  getUserUsernameTokenKind: oc
    .route({
      method: 'GET',
      path: '/user/{username}/token/{kind}',
      tags: ['User'],
      summary: 'Get a User Token',
      description:
        'It is used to generate OpenID Connect tokens as path parameters to a user of a given name.\n\nThis method is mainly used in the testing process, when, for example, the token received from the normal authenticaton flow is not available to the test code.\nGenerating an access token, for example, will let you avoid authentication, and immediately call an operation requiring the access token.',
    })
    .input(
      z.object({
        username: z.string(),
        kind: z.enum(["'access'", "'refresh'", "'authorization'", "'id'", "'selfie'", "'plain'"]),
        scope: z.string().exactOptional(),
      }),
    ),
}
