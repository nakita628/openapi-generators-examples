import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        '@id?': type('string').describe("URL of the Client's JSON representation."),
        client_id: type('string').describe('OAuth 2.0 client identifier string.'),
        'client_name?': type('string').describe(
          'Human-readable string name of the client to be presented to the end-user during authorization.',
        ),
        'client_secret?': type('string').describe('OAuth 2.0 client secret string. '),
        'client_uri?': type('string').describe(
          'URL string of a web page providing information about the client.',
        ),
        'contacts?': type('unknown[]').describe(
          'Array of strings representing ways to contact people responsible for this client, typically email addresses.',
        ),
        'grant_types?': type('unknown[]').describe(
          'Array of OAuth 2.0 grant type strings that the client can use at the token endpoint.',
        ),
        'jwks?': type('unknown[]').describe(
          "Client's JSON Web Key Set [RFC7517] document value, which contains the client's public keys.  The value of this field MUST be a JSON object containing a valid JWK Set.",
        ),
        'jwks_uri?': type('string').describe(
          "URL string referencing the client's JSON Web Key (JWK) Set [RFC7517] document, which contains the client's public keys.",
        ),
        'logo_email?': type('string').describe(
          'An email address used to generate a gravatar.com logo_uri.',
        ),
        'logo_uri?': type('string').describe('URL string that references a logo for the client.'),
        'policy_uri?': type('string').describe(
          'URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
        ),
        'redirect_uris?': type('unknown[]').describe(
          'Array of redirection URI strings for use in redirect-based flows such as the authorization code and implicit flows.',
        ),
        'response_types?': type('unknown[]').describe(
          'Array of the OAuth 2.0 response type strings that the client can use at the authorization endpoint.',
        ),
        'scope?': type('string').describe(
          'String containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
        ),
        'software_id?': type('string').describe(
          'A unique identifier string (e.g., a Universally Unique Identifier (UUID)) assigned by the client developer or software publisher used by registration endpoints to identify the client software to be dynamically registered.',
        ),
        'software_version?': type('string').describe(
          'A version identifier string for the client software identified by software_id.',
        ),
        'token_endpoint_auth_method?': type('string').describe(
          'String indicator of the requested authentication method for the token endpoint.',
        ),
        'tos_uri?': type('string').describe(
          'URL string that points to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
        ),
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
    .input(type({ client_id: type('string') }))
    .output(
      type({
        '@id?': type('string').describe("URL of the Client's JSON representation."),
        client_id: type('string').describe('OAuth 2.0 client identifier string.'),
        'client_name?': type('string').describe(
          'Human-readable string name of the client to be presented to the end-user during authorization.',
        ),
        'client_secret?': type('string').describe('OAuth 2.0 client secret string. '),
        'client_uri?': type('string').describe(
          'URL string of a web page providing information about the client.',
        ),
        'contacts?': type('unknown[]').describe(
          'Array of strings representing ways to contact people responsible for this client, typically email addresses.',
        ),
        'grant_types?': type('unknown[]').describe(
          'Array of OAuth 2.0 grant type strings that the client can use at the token endpoint.',
        ),
        'jwks?': type('unknown[]').describe(
          "Client's JSON Web Key Set [RFC7517] document value, which contains the client's public keys.  The value of this field MUST be a JSON object containing a valid JWK Set.",
        ),
        'jwks_uri?': type('string').describe(
          "URL string referencing the client's JSON Web Key (JWK) Set [RFC7517] document, which contains the client's public keys.",
        ),
        'logo_email?': type('string').describe(
          'An email address used to generate a gravatar.com logo_uri.',
        ),
        'logo_uri?': type('string').describe('URL string that references a logo for the client.'),
        'policy_uri?': type('string').describe(
          'URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
        ),
        'redirect_uris?': type('unknown[]').describe(
          'Array of redirection URI strings for use in redirect-based flows such as the authorization code and implicit flows.',
        ),
        'response_types?': type('unknown[]').describe(
          'Array of the OAuth 2.0 response type strings that the client can use at the authorization endpoint.',
        ),
        'scope?': type('string').describe(
          'String containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
        ),
        'software_id?': type('string').describe(
          'A unique identifier string (e.g., a Universally Unique Identifier (UUID)) assigned by the client developer or software publisher used by registration endpoints to identify the client software to be dynamically registered.',
        ),
        'software_version?': type('string').describe(
          'A version identifier string for the client software identified by software_id.',
        ),
        'token_endpoint_auth_method?': type('string').describe(
          'String indicator of the requested authentication method for the token endpoint.',
        ),
        'tos_uri?': type('string').describe(
          'URL string that points to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
        ),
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
      type({
        client_id: type('string'),
        kind: type.enumerated("'registration'", "'selfie'", "'plain'"),
      }),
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
    .input(type({ domainname: type('string') }))
    .output(
      type({
        '@id?': type('string').describe("The URL of the domain's JSON representation."),
        'logo?': type('string').describe(
          'The URL of the domain logo. The image from this address is displayed on the webpage of the domain.',
        ),
        'members?': type('unknown[]').describe('The tenants included in a domain.'),
        'name?': type('string').describe('The displayed domain name.'),
        'profile?': type('string').describe("The URL of the domain's webpage."),
        'sub?': type('string').describe(
          'The fully qualified DNS name of the domain (e.g. phantauth.net).',
        ),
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
    .input(type({ fleetname: type('string') }))
    .output(
      type({
        '@id?': type('string').describe("URL of the Fleet's JSON representation."),
        'logo?': type('string').describe(
          'The URL of the fleet logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
        ),
        'logo_email?': type('string').describe(
          'The email address of the fleet, either generated or provided in the `sub` property. The fleet logo can be customized by the use of the gravater associated with this email address.',
        ),
        'members?': type('unknown[]').describe('The client objects included in a fleet.'),
        'name?': type('string').describe('The displayed fleet name.'),
        'profile?': type('string').describe('The URL of the Fleet profile.'),
        sub: type('string').describe(
          'The name or email address of a given fleet. The fleet properties and fleet members are generated from this name. If provide an email address, you can customize the fleet logo by the use of the gravatar associated with the email address.',
        ),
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
    .input(type({ teamname: type('string') }))
    .output(
      type({
        '@id?': type('string').describe("URL of the Teams's JSON representation."),
        'logo?': type('string').describe(
          'The URL of the team logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
        ),
        'logo_email?': type('string').describe(
          'The email address of the team, either generated or provided in the `sub` property. The team logo can be customized by the use of the gravater associated with this email address.',
        ),
        'members?': type('unknown[]').describe('The user objects that generate a team member.'),
        'name?': type('string').describe('The displayed team name.'),
        'profile?': type('string').describe('The URL of the Team profile.'),
        sub: type('string').describe(
          'The name or email address of a given team. The team properties and team members are generated from this name. If you provide an email address, you can customize the team logo by the use of the gravatar associated with the email address.',
        ),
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
    .input(type({ tenantname: type('string') }))
    .output(
      type({
        '@id?': type('string').describe("The URL of the tenant's JSON representation."),
        'about?': type('string').describe(
          'A detailed description of the tenant. If it takes the value of an URL, the description is downloaded from the given URL, otherwise the value it takes is the description itself. Markdown formatting can be used in the description.',
        ),
        'attribution?': type('string').describe(
          'The attribution of the external data source or random user generator. Its value can have markdown formatting, that is, the external source can contain highlights and links.',
        ),
        'depot?': type('string').describe(
          "It defines the place of the CSV file containing the resource data in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the type of the object to be generated (user, team) in the `kind` parameter.\n\nThe first line of the CSV file contains the resource property names, the following lines, on the other hand, contain the relevant data.\nIn the case of nested properties, a '.' character separates the elements of the property name (e.g. address.formatted).",
        ),
        'depots?': type('unknown[]').describe(
          'A list of resource types supported by the external CSV set in `depot`.',
        ),
        'domain?': type('boolean').describe(
          'True in the case of a domain tenant collecting several tenants, otherwise false.',
        ),
        'factories?': type('unknown[]').describe(
          'A list of resource types supported by the external generator set in `factory`.',
        ),
        'factory?': type('string').describe(
          'The address of the custom random resource generator (user, team) in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the type of the object to be generated (user, team) in the `kind` parameter, and the identifier of the object to be generated in the `name` parameter.',
        ),
        'favicon?': type('string').describe(
          "The URL of the tenant favicon. The image from this address appears as a shortcut icon in the browser when a user visits the tenant's webpages.",
        ),
        issuer: type('string').describe(
          'The URL of the tenant OpenID Connect issuer. This value allows you to get, for example, the [OpenID Provider Metadata](https://openid.net/specs/openid-connect-discovery-1_0.html#ProviderMetadata).\nAs a webpage, it contains information on the use if the given tenant.',
        ),
        'logo?': type('string').describe(
          "The URL of the tenant logo. The image from this address appears in the address bar of the tenant's webpages and the pages that contain the list of available tenants.",
        ),
        'name?': type('string').describe(
          "The displayed tenant name. In lack of such name, the DNS name of the tenant is displayed in the address bar of the tenant's webpages.",
        ),
        'script?': type('string').describe(
          'The URL of a custom JavaScript file can be automatically inserted in the login.html, consent.html, és test.html pages.',
        ),
        'sheet?': type('string').describe(
          "It is used to give the identifyer of a public Google Sheet document. The first line of the table contains the user property names, the following lines, on the other hand, contain the relevant data.\nIn the case of nested properties, a '.' character separates the elements of the property name (e.g. address.formatted).",
        ),
        sub: type('string').describe(
          'The fully qualified DNS domain name of the tenant. In the case of official and shared tenants (phantauth.net and phantauth.cf DNS domain), the DNS domain can be omitted (e.g. *default* or *faker*).',
        ),
        'subtenant?': type('boolean').describe(
          'True in the case of a tenant referred to in a domain tenant, otherwise false.',
        ),
        'summary?': type('string').describe(
          "A one-line description, the watchword of the tenant. It appears on the tenant's startup page and the pages that contain the list of available tenants. It takes the valua of an unformatted text.",
        ),
        'template?': type('string').describe(
          'It defines the place of the templates of the HTML pages of the tenant in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the page name in a `resource` parameter. By default, it takes the following value: `https://default.phantauth.net{/resource}`.',
        ),
        'theme?': type('string').describe(
          "The URL of the CSS style sheet used for the tenant's webpages.\nThe default webpage templates were created by the use of the Bootstrap library, therefore, the Bootstrap CSS URL has to be provided when such a webpage is used.",
        ),
        'userinfo?': 'string',
        'website?': type('string').describe(
          "The website address associated with the tenant. If a tenant doesn't have a website, its value is identical with that of the `issuer` property.",
        ),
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
      type({
        '@id?': type('string').describe("The URL of the user's JSON representation."),
        'address?': type({
          'country?': type('string').describe('Country name component.'),
          'formatted?': type('string').describe(
            'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
          ),
          'locality?': type('string').describe('City or locality component.'),
          'postal_code?': type('string').describe('Zip code or postal code component.'),
          'region?': type('string').describe('State, province, prefecture, or region component.'),
          'street_address?': type('string').describe(
            'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
          ),
        }).describe("The user's preferred postal address."),
        'birthdate?': type('string').describe(
          "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
        ),
        'email?': type('string').describe("The user's preferred email address."),
        'email_verified?': type('boolean').describe(
          "True if the user's e-mail address has been verified; otherwise false.",
        ),
        'family_name?': type('string').describe("The user's surname(s) or last name(s)."),
        'gender?': type('string').describe(
          "The enduser's gender. Possible values are: female, male, and unknown.",
        ),
        'given_name?': type('string').describe("The user's given name(s) or first name(s)."),
        'locale?': type('string').describe(
          "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
        ),
        'me?': type('string').describe("The simplified URL of the user's profile page."),
        'middle_name?': type('string').describe("The user's middle name(s)."),
        'name?': type('string').describe(
          "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
        ),
        'nickname?': type('string').describe(
          'A casual name of the User that may or may not be the same as the given_name.',
        ),
        'password?': type('string').describe("The user's generated password."),
        'phone_number?': type('string').describe("The user's preferred telephone number."),
        'phone_number_verified?': type('boolean').describe(
          "True if the enduser's phone number has been verified; otherwise false.",
        ),
        'picture?': type('string').describe("The URL of the user's profile picture."),
        'preferred_username?': type('string').describe(
          'A shorthand name by which the user wishes to be referred to at the Relying Party.',
        ),
        'profile?': type('string').describe("The URL of the user's profile page."),
        sub: type('string').describe('Subject - User identifier at the issuer.'),
        'uid?': type('string').describe(
          "The user's simplified, shortened identifier at the Issuer.",
        ),
        'updated_at?': type('number').describe(
          "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
        ),
        'webmail?': type('string').describe("The URL of user's mailbox in a webmail application."),
        'website?': type('string').describe("The URL of the user's webpage or blog."),
        'zoneinfo?': type('string').describe(
          "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
        ),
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
    .input(type({ username: type('string') }))
    .output(
      type({
        '@id?': type('string').describe("The URL of the user's JSON representation."),
        'address?': type({
          'country?': type('string').describe('Country name component.'),
          'formatted?': type('string').describe(
            'Full mailing address, formatted for display or use on a mailing label. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
          ),
          'locality?': type('string').describe('City or locality component.'),
          'postal_code?': type('string').describe('Zip code or postal code component.'),
          'region?': type('string').describe('State, province, prefecture, or region component.'),
          'street_address?': type('string').describe(
            'Full street address component, which MAY include house number, street name, post office box, and multi-line extended street address information. This field MAY contain multiple lines, separated by newlines. Newlines can be represented either as a carriage return/line feed pair or as a single line feed character.',
          ),
        }).describe("The user's preferred postal address."),
        'birthdate?': type('string').describe(
          "The user's birthday, represented as an ISO 8601:2004 [ISO8601‑2004] YYYY-MM-DD format.",
        ),
        'email?': type('string').describe("The user's preferred email address."),
        'email_verified?': type('boolean').describe(
          "True if the user's e-mail address has been verified; otherwise false.",
        ),
        'family_name?': type('string').describe("The user's surname(s) or last name(s)."),
        'gender?': type('string').describe(
          "The enduser's gender. Possible values are: female, male, and unknown.",
        ),
        'given_name?': type('string').describe("The user's given name(s) or first name(s)."),
        'locale?': type('string').describe(
          "The user's locale, represented as a BCP47 [RFC5646] language tag. It is an ISO 639-1 Alpha-2 language code in lowercase and an ISO 3166-1 Alpha-2 country code in uppercase letters, separated by a dash.",
        ),
        'me?': type('string').describe("The simplified URL of the user's profile page."),
        'middle_name?': type('string').describe("The user's middle name(s)."),
        'name?': type('string').describe(
          "The user's full name in displayable form, including all name parts, possibly including titles and suffixes, ordered according to the enduser's locale and preferences.",
        ),
        'nickname?': type('string').describe(
          'A casual name of the User that may or may not be the same as the given_name.',
        ),
        'password?': type('string').describe("The user's generated password."),
        'phone_number?': type('string').describe("The user's preferred telephone number."),
        'phone_number_verified?': type('boolean').describe(
          "True if the enduser's phone number has been verified; otherwise false.",
        ),
        'picture?': type('string').describe("The URL of the user's profile picture."),
        'preferred_username?': type('string').describe(
          'A shorthand name by which the user wishes to be referred to at the Relying Party.',
        ),
        'profile?': type('string').describe("The URL of the user's profile page."),
        sub: type('string').describe('Subject - User identifier at the issuer.'),
        'uid?': type('string').describe(
          "The user's simplified, shortened identifier at the Issuer.",
        ),
        'updated_at?': type('number').describe(
          "The time when the User's information was last updated. Its value is a JSON number representing the number of seconds from 1970-01-01T0:0:0Z as measured in UTC until the date/time.",
        ),
        'webmail?': type('string').describe("The URL of user's mailbox in a webmail application."),
        'website?': type('string').describe("The URL of the user's webpage or blog."),
        'zoneinfo?': type('string').describe(
          "A string from the zoneinfo time zone database representing the user's time zone. For example, Europe/Paris or America/Los_Angeles.",
        ),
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
      type({
        username: type('string'),
        kind: type.enumerated(
          "'access'",
          "'refresh'",
          "'authorization'",
          "'id'",
          "'selfie'",
          "'plain'",
        ),
        'scope?': type('string'),
      }),
    ),
}
