import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const tenantRouter = t.router({
  getTenantTenantname: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tenantname: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '@id': Schema.optionalKey(
            Schema.String.annotate({ description: "The URL of the tenant's JSON representation." }),
          ),
          about: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A detailed description of the tenant. If it takes the value of an URL, the description is downloaded from the given URL, otherwise the value it takes is the description itself. Markdown formatting can be used in the description.',
            }),
          ),
          attribution: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The attribution of the external data source or random user generator. Its value can have markdown formatting, that is, the external source can contain highlights and links.',
            }),
          ),
          depot: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "It defines the place of the CSV file containing the resource data in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the type of the object to be generated (user, team) in the `kind` parameter.\n\nThe first line of the CSV file contains the resource property names, the following lines, on the other hand, contain the relevant data.\nIn the case of nested properties, a '.' character separates the elements of the property name (e.g. address.formatted).",
            }),
          ),
          depots: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'A list of resource types supported by the external CSV set in `depot`.',
            }),
          ),
          domain: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'True in the case of a domain tenant collecting several tenants, otherwise false.',
            }),
          ),
          factories: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'A list of resource types supported by the external generator set in `factory`.',
            }),
          ),
          factory: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The address of the custom random resource generator (user, team) in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the type of the object to be generated (user, team) in the `kind` parameter, and the identifier of the object to be generated in the `name` parameter.',
            }),
          ),
          favicon: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URL of the tenant favicon. The image from this address appears as a shortcut icon in the browser when a user visits the tenant's webpages.",
            }),
          ),
          issuer: Schema.String.annotate({
            description:
              'The URL of the tenant OpenID Connect issuer. This value allows you to get, for example, the [OpenID Provider Metadata](https://openid.net/specs/openid-connect-discovery-1_0.html#ProviderMetadata).\nAs a webpage, it contains information on the use if the given tenant.',
          }),
          logo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URL of the tenant logo. The image from this address appears in the address bar of the tenant's webpages and the pages that contain the list of available tenants.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The displayed tenant name. In lack of such name, the DNS name of the tenant is displayed in the address bar of the tenant's webpages.",
            }),
          ),
          script: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL of a custom JavaScript file can be automatically inserted in the login.html, consent.html, és test.html pages.',
            }),
          ),
          sheet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "It is used to give the identifyer of a public Google Sheet document. The first line of the table contains the user property names, the following lines, on the other hand, contain the relevant data.\nIn the case of nested properties, a '.' character separates the elements of the property name (e.g. address.formatted).",
            }),
          ),
          sub: Schema.String.annotate({
            description:
              'The fully qualified DNS domain name of the tenant. In the case of official and shared tenants (phantauth.net and phantauth.cf DNS domain), the DNS domain can be omitted (e.g. *default* or *faker*).',
          }),
          subtenant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'True in the case of a tenant referred to in a domain tenant, otherwise false.',
            }),
          ),
          summary: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A one-line description, the watchword of the tenant. It appears on the tenant's startup page and the pages that contain the list of available tenants. It takes the valua of an unformatted text.",
            }),
          ),
          template: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'It defines the place of the templates of the HTML pages of the tenant in [RFC 6570 - URI temaplate](https://tools.ietf.org/html/rfc6570) format.\nThe URI template receives the page name in a `resource` parameter. By default, it takes the following value: `https://default.phantauth.net{/resource}`.',
            }),
          ),
          theme: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URL of the CSS style sheet used for the tenant's webpages.\nThe default webpage templates were created by the use of the Bootstrap library, therefore, the Bootstrap CSS URL has to be provided when such a webpage is used.",
            }),
          ),
          userinfo: Schema.optionalKey(Schema.String),
          website: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The website address associated with the tenant. If a tenant doesn't have a website, its value is identical with that of the `issuer` property.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
