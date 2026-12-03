import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountNameSchema,
  CountSchema,
  KindSchema,
  LimitSchema,
  OffsetSchema,
  ResourceIDSchema,
  ResourceVersionSchema,
  RoleTypeSchema,
} from './components'

export const contract = {
  getAuthenticators: oc
    .route({
      method: 'GET',
      path: '/authenticators',
      tags: ['status'],
      summary: 'Details about which authenticators are on the Conjur Server',
      description:
        'Response contains three members: installed, configured, and enabled.\n\ninstalled: The authenticator is implemented in Conjur and is available for configuration\nconfigured: The authenticator has a webservice in the DB that was loaded by policy\nenabled: The authenticator is enabled (in the DB or in the ENV) and is ready for authentication\n',
      successDescription: 'Details about authenticators for this Conjur server',
    })
    .output(
      z.object({
        configured: z
          .array(z.string())
          .meta({
            description: 'The authenticators configured on the Conjur server',
            examples: [['authn']],
          })
          .exactOptional(),
        enabled: z
          .array(z.string())
          .meta({
            description: 'The authenticators enabled on the Conjur server',
            examples: [['authn']],
          })
          .exactOptional(),
        installed: z
          .array(z.string())
          .meta({
            description: 'The authenticators installed on the Conjur server',
            examples: [['authn']],
          })
          .exactOptional(),
      }),
    ),
  postAuthnAzureServiceIdAccountLoginAuthenticate: oc
    .route({
      method: 'POST',
      path: '/authn-azure/{service_id}/{account}/{login}/authenticate',
      tags: ['authentication'],
      summary: 'Gets a short-lived access token for applications running in Azure.',
      description:
        'The access token is used to communicate to the REST API that\nthe bearer of the token has been authorized to access the API and perform\nspecific actions specified by the scope that was granted during authorization.\n\nFor API usage, the base64-encoded access token is ordinarily passed as an HTTP\nAuthorization header as `Authorization: Token token=<base64-encoded token>`.\n\nThe `login` must be URL encoded and the host ID must have the prefix\n`host/`. For example, the host webserver would login as `host/webserver`,\nand would be encoded as `host%2Fwebserver`.\n\nThe `service_id`, if given, must be URL encoded. For example,\n`prod/gke` must be encoded as `prod%2Fgke`.\n\nTo authenticate to Conjur using this endpoint, reference the detailed\ndocumentation: [Azure Authenticator](https://docs.conjur.org/Latest/en/Content/Operations/Services/azure_authn.htm) (`authn-azure`).\n',
    })
    .input(
      z.object({
        service_id: z.string(),
        account: AccountNameSchema,
        login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
      }),
    ),
  postAuthnGcpAccountAuthenticate: oc
    .route({
      method: 'POST',
      path: '/authn-gcp/{account}/authenticate',
      tags: ['authentication'],
      summary:
        'Gets a short-lived access token for applications running in\nGoogle Cloud Platform.\n',
      description:
        'Use the GCP Authenticator API to send an authentication\nrequest from a Google Cloud service to Conjur.\n\nFor more information, see [the documentation](https://docs.conjur.org/Latest/en/Content/Operations/Services/cjr-gcp-authn.htm).\n',
    })
    .input(z.object({ account: z.string() })),
  getAuthnGcpAccountStatus: oc
    .route({
      method: 'GET',
      path: '/authn-gcp/{account}/status',
      tags: ['status'],
      summary: 'Details whether an authentication service has been configured properly',
      description:
        'Once the status webservice has been properly configured and the relevant user\ngroups have been given permissions to access the status webservice, the\nusers in those groups can check the status of the authenticator.\n\nThis operation only supports the GCP authenticator\n\nSee [Conjur Documentation](https://docs.conjur.org/Latest/en/Content/Integrations/Authn-status.htm)\nfor details on setting up the authenticator status webservice.\n',
    })
    .input(z.object({ account: z.string() })),
  postAuthnIamServiceIdAccountLoginAuthenticate: oc
    .route({
      method: 'POST',
      path: '/authn-iam/{service_id}/{account}/{login}/authenticate',
      tags: ['authentication'],
      summary: 'Get a short-lived access token for applications running in AWS.',
      description:
        'The access token is used to communicate to the REST API that\nthe bearer of the token has been authorized to access the API and perform\nspecific actions specified by the scope that was granted during authorization.\n\nFor API usage, the base64-encoded access token is ordinarily passed as an HTTP\nAuthorization header as `Authorization: Token token=<base64-encoded token>`.\n\nThe `login` must be URL encoded and the host ID must have the prefix\n`host/`. For example, the host webserver would login as `host/webserver`,\nand would be encoded as `host%2Fwebserver`.\n\nThe `service_id`, if given, must be URL encoded. For example,\n`prod/gke` must be encoded as `prod%2Fgke`.\n\nFor detailed instructions on authenticating to Conjur using this endpoint,\nreference the documentation:\n[AWS IAM Authenticator](https://docs.conjur.org/Latest/en/Content/Operations/Services/AWS_IAM_Authenticator.htm) (`authn-iam`).\n',
    })
    .input(
      z.object({
        service_id: z.string(),
        account: AccountNameSchema,
        login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
      }),
    ),
  postAuthnJwtServiceIdAccountAuthenticate: oc
    .route({
      method: 'POST',
      path: '/authn-jwt/{service_id}/{account}/authenticate',
      tags: ['authentication'],
      summary:
        'Gets a short-lived access token for applications using JSON Web Token (JWT)\nto access the Conjur API.\n',
      description:
        'Use the JWT Authenticator to leverage the identity layer\nprovided by JWT to authenticate with Conjur.\n',
    })
    .input(z.object({ account: AccountNameSchema, service_id: z.string() })),
  postAuthnJwtServiceIdAccountIdAuthenticate: oc
    .route({
      method: 'POST',
      path: '/authn-jwt/{service_id}/{account}/{id}/authenticate',
      tags: ['authentication'],
      summary:
        'Gets a short-lived access token for applications using JSON Web Token (JWT)\nto access the Conjur API. Covers the case of use of optional URL parameter "ID"\n',
      description:
        'Use the JWT Authenticator to leverage the identity layer\nprovided by JWT to authenticate with Conjur.\n',
    })
    .input(
      z.object({
        account: AccountNameSchema,
        id: z
          .string()
          .min(1)
          .meta({ description: 'Represents the user/host identity', examples: ['SomeUserID'] }),
        service_id: z.string(),
      }),
    ),
  postAuthnK8sServiceIdInjectClientCert: oc
    .route({
      method: 'POST',
      path: '/authn-k8s/{service_id}/inject_client_cert',
      tags: ['authentication'],
      summary:
        "For applications running in Kubernetes; sends Conjur a certificate\nsigning request (CSR) and requests a client certificate injected into\nthe application's Kubernetes pod.\n",
      description:
        'This request sends a Certificate Signing Request to Conjur,\nwhich uses the Kubernetes API to inject a client certificate into the\napplication pod.\n\nThis endpoint requires a properly configured Conjur Certificate Authority\nservice alongside a properly configured and enabled Kubernetes authenticator.\nFor detailed instructions,\nsee [the documentation](https://docs.conjur.org/Latest/en/Content/Integrations/kubernetes.htm).\n',
      successStatus: 202,
      successDescription: 'The injected certificate was accepted.',
    })
    .input(z.object({ service_id: z.string() })),
  postAuthnK8sServiceIdAccountLoginAuthenticate: oc
    .route({
      method: 'POST',
      path: '/authn-k8s/{service_id}/{account}/{login}/authenticate',
      tags: ['authentication'],
      summary: 'Gets a short-lived access token for applications running in Kubernetes.',
      description:
        'The access token is used to communicate to the REST API that\nthe bearer of the token has been authorized to access the API and perform\nspecific actions specified by the scope that was granted during authorization.\n\nFor API usage, the base64-encoded access token is ordinarily passed as an HTTP\nAuthorization header as `Authorization: Token token=<base64-encoded token>`.\n\nThe `login` must be URL encoded and the host ID must have the prefix\n`host/`. For example, the host webserver would login as `host/webserver`,\nand would be encoded as `host%2Fwebserver`.\n\nThe `service_id`, if given, must be URL encoded. For example,\n`prod/gke` must be encoded as `prod%2Fgke`.\n\nTo authenticate to Conjur using this endpoint, reference the detailed\ndocumentation: [Kubernetes Authenticator](https://docs.conjur.org/Latest/en/Content/Operations/Services/k8s_auth.htm) (`authn-k8s`).\n',
    })
    .input(
      z.object({
        service_id: z.string(),
        account: AccountNameSchema,
        login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
      }),
    ),
  getAuthnLdapServiceIdAccountLogin: oc
    .route({
      method: 'GET',
      path: '/authn-ldap/{service_id}/{account}/login',
      tags: ['authentication'],
      summary:
        'Gets the Conjur API key of a user given the LDAP username and\npassword via HTTP Basic Authentication.\n',
      description:
        "Exchange your LDAP credentials for a Conjur API key. Once the\nAPI key is obtained, it may be used to inexpensively obtain access\ntokens by calling the Authenticate method. An access token\nis required to use most other parts of the Conjur API.\n\nThe Basic authentication-compliant header is formed by:\n1. Concatenating the LDAP username, a literal colon character ':',\n   and the password to create the authentication string.\n2. Base64-encoding the authentication string.\n3. Prefixing the authentication string with the scheme: `Basic `\n   (note the required space).\n4. Providing the result as the value of the `Authorization` HTTP header:\n   `Authorization: Basic <authentication string>`.\n\nYour HTTP/REST client probably provides HTTP basic authentication support.\n",
    })
    .input(z.object({ service_id: z.string(), account: AccountNameSchema })),
  postAuthnLdapServiceIdAccountLoginAuthenticate: oc
    .route({
      method: 'POST',
      path: '/authn-ldap/{service_id}/{account}/{login}/authenticate',
      tags: ['authentication'],
      summary:
        'Gets a short-lived access token for users and hosts using their\nLDAP identity to access the Conjur API.\n',
      description:
        'The access token is used to communicate to the REST API that\nthe bearer of the token has been authorized to access the API and perform\nspecific actions specified by the scope that was granted during authorization.\n\nFor API usage, the base64-encoded access token is ordinarily passed as an HTTP\nAuthorization header as `Authorization: Token token=<base64-encoded token>`.\n\nThe `login` must be URL encoded. For example, `alice@devops` must be\nencoded as `alice%40devops`.\n\nThe `service_id`, if given, must be URL encoded. For example,\n`prod/gke` must be encoded as `prod%2Fgke`.\n\nFor host authentication, the `login` is the host ID with the prefix\n`host/`. For example, the host webserver would login as `host/webserver`,\nand would be encoded as `host%2Fwebserver`.\n\nTo authenticate to Conjur using a LDAP, reference the detailed documentation:\n[LDAP Authenticator](https://docs.conjur.org/Latest/en/Content/Integrations/ldap/ldap_authenticator.html) (`authn-ldap`).\n',
    })
    .input(
      z.object({
        service_id: z.string(),
        account: AccountNameSchema,
        login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
      }),
    ),
  postAuthnOidcServiceIdAccountAuthenticate: oc
    .route({
      method: 'POST',
      path: '/authn-oidc/{service_id}/{account}/authenticate',
      tags: ['authentication'],
      summary:
        'Gets a short-lived access token for applications using OpenID\nConnect (OIDC) to access the Conjur API.\n',
      description:
        'Use the OIDC Authenticator to leverage the identity layer\nprovided by OIDC to authenticate with Conjur.\n\nFor more information see [the documentation](https://docs.conjur.org/Latest/en/Content/OIDC/OIDC.htm).\n',
    })
    .input(z.object({ service_id: z.string(), account: AccountNameSchema })),
  putAuthnAccountApiKey: oc
    .route({
      method: 'PUT',
      path: '/authn/{account}/api_key',
      tags: ['authentication'],
      summary: "Rotates a role's API key.",
      description:
        "Any role can rotate its own API key. The name and password\n(for users) or current API key (for hosts and users) of the role must\nbe provided via HTTP Basic Authorization.\n\nTo rotate another role's API key, you may provide your name and password\n(for users) or current API key (for hosts and users) via HTTP Basic\nAuthorization with the request. Alternatively, you may provide your\nConjur access token via the standard Conjur `Authorization` header.\n\nThe Basic authentication-compliant header is formed by:\n1. Concatenating the role's name, a literal colon character ':',\n   and the password or API key to create the authentication string.\n2. Base64-encoding the authentication string.\n3. Prefixing the authentication string with the scheme: `Basic `\n   (note the required space).\n4. Providing the result as the value of the `Authorization` HTTP header:\n   `Authorization: Basic <authentication string>`.\n\nYour HTTP/REST client probably provides HTTP basic authentication support.\nFor example, `curl` and all of the Conjur client libraries provide this.\n\nIf using the Conjur `Authorization` header, its value should be set to\n`Token token=<base64-encoded access token>`.\n\nNote that the body of the request must be the empty string.\n",
    })
    .input(z.object({ account: AccountNameSchema, role: RoleTypeSchema.exactOptional() })),
  getAuthnAccountLogin: oc
    .route({
      method: 'GET',
      path: '/authn/{account}/login',
      tags: ['authentication'],
      summary:
        'Gets the API key of a user given the username and password\nvia HTTP Basic Authentication.\n',
      description:
        "Passwords are stored in the Conjur database using `bcrypt`\nwith a work factor of 12. Therefore, login is a fairly expensive operation.\nHowever, once the API key is obtained, it may be used to inexpensively\nobtain access tokens by calling the Authenticate method. An access token\nis required to use most other parts of the Conjur API.\n\nThe Basic authentication-compliant header is formed by:\n1. Concatenating the role's name, a literal colon character ':',\n   and the password or API key to create the authentication string.\n2. Base64-encoding the authentication string.\n3. Prefixing the authentication string with the scheme: `Basic `\n   (note the required space).\n4. Providing the result as the value of the `Authorization` HTTP header:\n   `Authorization: Basic <authentication string>`.\n\nYour HTTP/REST client probably provides HTTP basic authentication support.\nFor example, `curl` and all of the Conjur client libraries provide this.\n\nNote that machine roles (Hosts) do not have passwords and do not need to\nuse this endpoint.\n",
      successDescription: 'The response body is the API key',
    })
    .input(z.object({ account: AccountNameSchema })),
  putAuthnAccountPassword: oc
    .route({
      method: 'PUT',
      path: '/authn/{account}/password',
      tags: ['authentication'],
      summary: 'Changes a user’s password.',
      description:
        "You must provide the login name and current password or\nAPI key of the user whose password is to be updated in an HTTP Basic\nAuthentication header. Also replaces the user’s API key with a new\nsecurely generated random value. You can fetch the new API key using\nthe Login method.\n\nThe Basic authentication-compliant header is formed by:\n1. Concatenating the role's name, a literal colon character ':',\n   and the password or API key to create the authentication string.\n2. Base64-encoding the authentication string.\n3. Prefixing the authentication string with the scheme: `Basic `\n   (note the required space).\n4. Providing the result as the value of the `Authorization` HTTP header:\n   `Authorization: Basic <authentication string>`.\n\nYour HTTP/REST client probably provides HTTP basic authentication\nsupport. For example, `curl` and all of the Conjur client libraries\nprovide this.\n\nNote that machine roles (Hosts) do not have passwords. They authenticate\nusing their API keys, while passwords are only used by human users.\n",
      successStatus: 204,
      successDescription: 'The password has been changed',
    })
    .input(z.object({ account: AccountNameSchema })),
  postAuthnAccountLoginAuthenticate: oc
    .route({
      method: 'POST',
      path: '/authn/{account}/{login}/authenticate',
      tags: ['authentication'],
      summary:
        'Gets a short-lived access token, which is required in the header\nof most subsequent API requests.\n',
      description:
        'A client can obtain an access token by presenting a valid\nlogin name and API key.\n\nThe access token is used to communicate to the REST API that the bearer\nof the token has been authorized to access the API and perform specific\nactions specified by the scope that was granted during authorization.\n\nThe `login` must be URL encoded. For example, `alice@devops` must be\nencoded as `alice%40devops`.\n\nThe `service_id`, if given, must be URL encoded. For example,\n`prod/gke` must be encoded as `prod%2Fgke`.\n\nFor host authentication, the `login` is the host ID with the prefix\n`host/`. For example, the host webserver would login as `host/webserver`,\nand would be encoded as `host%2Fwebserver`.\n\nFor API usage, the base64-encoded access token is ordinarily passed as an HTTP\nAuthorization header as `Authorization: Token token=<base64-encoded token>`.\n\nThis is the default authentication endpoint only. See other endpoints for\ndetails on authenticating to Conjur using another method, e.g. for\napplications running in Azure or Kubernetes.\n',
      successDescription: 'The response is an access token for conjur',
    })
    .input(
      z.object({
        account: AccountNameSchema,
        login: z
          .string()
          .min(1)
          .meta({ examples: ['admin'] }),
      }),
    ),
  postCaAccountServiceIdSign: oc
    .route({
      method: 'POST',
      path: '/ca/{account}/{service_id}/sign',
      tags: ['certificate authority'],
      summary: 'Gets a signed certificate from the configured Certificate Authority service.',
      description:
        'Gets a signed certificate from the configured Certificate Authority service.\n\nThe request must include a valid Certificate Signing Request, and a desired TTL in ISO 8601 format.\n\n*** IMPORTANT ***\nThis endpoint is part of an early implementation of support for using Conjur as a certificate\nauthority, and is currently available at the Community (or early alpha) level.\nThis endpoint is still subject to breaking changes in the future.\n',
      successStatus: 201,
      successDescription: 'The response body is the newly signed certificate',
    })
    .input(
      z.object({
        account: AccountNameSchema,
        service_id: z
          .string()
          .min(1)
          .meta({ examples: ['ca-service'] }),
      }),
    )
    .output(z.object({ certificate: z.string().exactOptional() })),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['status'],
      summary: 'Health info about conjur',
      description:
        'You can request health checks against any cluster node using the Conjur API.\nThese routes do not require authentication.\n\nThe health check attempts an internal HTTP or TCP connection to\neach Conjur Enterprise service. It also attempts a simple transaction against all internal databases.\n',
      successDescription: 'The tests were successful',
    })
    .output(z.object({})),
  postHostFactoriesHosts: oc
    .route({
      method: 'POST',
      path: '/host_factories/hosts',
      tags: ['host factory'],
      summary: 'Creates a Host using the Host Factory.',
      description:
        'Creates a Host using the Host Factory and returns a JSON description of it.\n\nRequires a host factory token, which can be created using the create tokens API.\nIn practice, this token is usually provided automatically as part of Conjur integration with your\nhost provisioning infrastructure.\n\nNote: If the token was created with a CIDR restriction, you must make this API request from a whitelisted address.\n',
      successStatus: 201,
      successDescription: 'The response body contains the newly-created host',
    })
    .output(
      z
        .object({
          annotations: z.array(z.string()),
          api_key: z.string(),
          created_at: z.string(),
          id: z.string(),
          owner: z.string(),
          permissions: z.array(z.string()),
        })
        .meta({
          description: 'Contains information about a created host',
          examples: [
            {
              annotations: [],
              api_key: 'rq5bk73nwjnm52zdj87993ezmvx3m75k3whwxszekvmnwdqek0r',
              created_at: '2017-08-07T22:30:00.145+00:00',
              id: 'myorg:host:brand-new-host',
              owner: 'myorg:host_factory:hf-db',
              permissions: [],
            },
          ],
        }),
    ),
  postHostFactoryTokens: oc
    .route({
      method: 'POST',
      path: '/host_factory_tokens',
      tags: ['host factory'],
      summary: 'Creates one or more host identity tokens.',
      description:
        'Creates one or more tokens which can be used to bootstrap host identity. Responds with a JSON document containing the tokens and their restrictions.\n\nIf the tokens are created with a CIDR restriction, Conjur will only accept them from the whitelisted IP ranges.\n\n##### Permissions required\n#\n`execute` privilege on the Host Factory."\n',
      successDescription: 'Zero or more tokens were created and delivered in the response body',
    })
    .output(
      z
        .array(z.object({ cidr: z.array(z.string()), expiration: z.string(), token: z.string() }))
        .meta({
          examples: [
            [
              {
                cidr: ['127.0.0.1/32', '127.0.0.2/32'],
                expiration: '2017-08-04T22:27:20+00:00',
                token: '281s2ag1g8s7gd2ezf6td3d619b52t9gaak3w8rj0p38124n384sq7x',
              },
              {
                cidr: ['127.0.0.1/32', '127.0.0.2/32'],
                expiration: '2017-08-04T22:27:20+00:00',
                token: '2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4',
              },
            ],
          ],
        }),
    ),
  deleteHostFactoryTokensToken: oc
    .route({
      method: 'DELETE',
      path: '/host_factory_tokens/{token}',
      tags: ['host factory'],
      summary: 'Revokes a token, immediately disabling it.',
      description:
        'Revokes a token, immediately disabling it.\n\n##### Permissions required\n\n`update` privilege on the host factory."\n',
      successStatus: 204,
      successDescription: 'Token was successfully revoked',
    })
    .input(
      z.object({
        token: z
          .string()
          .meta({ examples: ['2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4'] }),
      }),
    ),
  getInfo: oc
    .route({
      method: 'GET',
      path: '/info',
      tags: ['status'],
      summary: 'Basic information about the Conjur Enterprise server',
      description:
        'Information about the Conjur Enterprise node which was queried against.\n\nIncludes authenticator info, release/version info, configuration details,\ninternal services, and role information.\n',
      successDescription: 'info',
    })
    .output(
      z.object({
        authenticators: z
          .object({
            configured: z.array(z.string()).exactOptional(),
            enabled: z.array(z.string()).exactOptional(),
            installed: z.array(z.string()).exactOptional(),
          })
          .exactOptional(),
        configuration: z.object({}).exactOptional(),
        container: z.string().exactOptional(),
        release: z.string().exactOptional(),
        role: z.string().exactOptional(),
        services: z.object({}).exactOptional(),
        version: z.string().exactOptional(),
      }),
    ),
  postPoliciesAccountPolicyIdentifier: oc
    .route({
      method: 'POST',
      path: '/policies/{account}/policy/{identifier}',
      tags: ['policies'],
      summary: 'Adds data to the existing Conjur policy.',
      description:
        'Adds data to the existing Conjur policy. Deletions are not allowed.\nAny policy objects that exist on the server but are omitted from the\npolicy file will not be deleted and any explicit deletions in the policy file will result in an error.\n\n##### Permissions required\n\n`create` privilege on the policy."\n',
      successStatus: 201,
    })
    .input(z.object({ account: AccountNameSchema, identifier: ResourceIDSchema })),
  putPoliciesAccountPolicyIdentifier: oc
    .route({
      method: 'PUT',
      path: '/policies/{account}/policy/{identifier}',
      tags: ['policies'],
      summary: 'Loads or replaces a Conjur policy document.',
      description:
        'Loads or replaces a Conjur policy document.\n\n**Any policy data which already exists on the server but is not\nexplicitly specified in the new policy file will be deleted!**.\n',
      successStatus: 201,
      successDescription: 'Decsribes new data created by a successful policy load',
    })
    .input(z.object({ account: AccountNameSchema, identifier: ResourceIDSchema }))
    .output(
      z
        .object({
          created_roles: z.object({}).exactOptional(),
          version: z.number().exactOptional(),
        })
        .meta({
          examples: [
            {
              created_roles: {
                'myorg:host:database/db-host': {
                  api_key: '309yzpa1n5kp932waxw6d37x4hew2x8ve8w11m8xn92acfy672m929en',
                  id: 'myorg:host:database/db-host',
                },
              },
              version: 1,
            },
          ],
        }),
    ),
  patchPoliciesAccountPolicyIdentifier: oc
    .route({
      method: 'PATCH',
      path: '/policies/{account}/policy/{identifier}',
      tags: ['policies'],
      summary: 'Modifies an existing Conjur policy.',
      description:
        'Modifies an existing Conjur policy. Data may be explicitly deleted using\nthe `!delete`, `!revoke`, and `!deny` statements. Unlike `replace` mode,\nno data is ever implicitly deleted.\n\n##### Permissions required\n',
      successStatus: 201,
    })
    .input(z.object({ account: AccountNameSchema, identifier: ResourceIDSchema })),
  getPublicKeysAccountKindIdentifier: oc
    .route({
      method: 'GET',
      path: '/public_keys/{account}/{kind}/{identifier}',
      tags: ['public keys'],
      summary: 'Shows all public keys for a resource.',
      description:
        'Shows all public keys for a resource as newline delimited string for compatibility with the authorized_keys SSH format.\nReturns an empty string if the resource does not exist, to prevent attackers from determining whether a resource exists.\n',
      successDescription:
        'Public keys for a resource as newline delimited string for compatibility with the authorized_keys SSH format. Empty string if the resource does not exist',
    })
    .input(
      z.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
  getRemoteHealthRemote: oc
    .route({
      method: 'GET',
      path: '/remote_health/{remote}',
      tags: ['status'],
      summary: 'Health info about a given Conjur Enterprise server',
      description:
        'Use the remote_health route to check the health of any Conjur Enterprise Server from any other Conjur Enterprise Server.\nWith this route, you can check master health relative to a follower, or follower health relative\nto a standby, and so on.\n',
      successDescription: 'The tests were successful',
    })
    .input(z.object({ remote: z.string() }))
    .output(z.object({})),
  getResources: oc
    .route({
      method: 'GET',
      path: '/resources',
      tags: ['resources'],
      summary: 'Lists resources within an organization account.',
      description:
        'Lists resources within an organization account.\n\nIn the absence of an `account` query parameter, shows results for the account of the authorization token user.\n\nIf an `account` query parameter is given, shows results for the specified account.\n\nIf a `kind` query parameter is given, narrows results to only resources of that kind.\n\nIf a `limit` is given, returns no more than that number of results. Providing an `offset`\nskips a number of resources before returning the rest. In addition, providing an `offset`\nwill give `limit` a default value of 10 if none other is provided. These two parameters can\nbe combined to page through results.\n\nIf the parameter `count` is `true`, returns only the number of items in the list.\n\n##### Text search\n\nIf the `search` parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weighs results so that those\nwith matching id or a matching value of an annotation called `name` appear first, then those with\nanother matching annotation value, and finally those with a matching  `kind`."\n',
      successDescription: 'The response body contains a list of resources',
    })
    .input(
      z.object({
        account: AccountNameSchema.exactOptional(),
        kind: KindSchema.exactOptional(),
        search: z
          .string()
          .min(1)
          .meta({
            description: 'Only returns results that contain this string value',
            examples: ['password'],
          })
          .exactOptional(),
        offset: OffsetSchema.exactOptional(),
        limit: LimitSchema.exactOptional(),
        count: CountSchema.exactOptional(),
        role: RoleTypeSchema.exactOptional(),
        acting_as: RoleTypeSchema.exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z
            .object({
              annotations: z.array(z.string()).exactOptional(),
              created_at: z.string().exactOptional(),
              id: z.string().exactOptional(),
              owner: z.string().exactOptional(),
              permissions: z
                .array(
                  z.object({
                    policy: z.string().exactOptional(),
                    privilege: z.string().exactOptional(),
                    role: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              policy: z.string().exactOptional(),
              policy_versions: z
                .array(
                  z
                    .object({
                      client_ip: z.string().exactOptional(),
                      created_at: z.string().exactOptional(),
                      finished_at: z.string().exactOptional(),
                      id: z.string().exactOptional(),
                      policy_sha256: z.string().exactOptional(),
                      policy_text: z.string().exactOptional(),
                      role: z.string().exactOptional(),
                      version: z.number().exactOptional(),
                    })
                    .meta({
                      examples: [
                        {
                          client_ip: '172.19.0.6',
                          created_at: '2021-03-23T16:37:09.250+00:00',
                          finished_at: '2021-03-23T16:37:09.435+00:00',
                          id: 'dev:policy:root',
                          policy_sha256:
                            '73d7b43ab17d69d163dedfaac88ec02a9c18ed8675abe4fe5643cd33470baf86',
                          policy_text: '- !variable one/password\n- !variable testSecret\n',
                          role: 'dev:user:admin',
                          version: 15,
                        },
                      ],
                    }),
                )
                .exactOptional(),
              restricted_to: z.array(z.string()).exactOptional(),
              secrets: z
                .array(
                  z.object({
                    expires_at: z.string().exactOptional(),
                    version: z.number().exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              examples: [
                {
                  annotations: [],
                  created_at: '2021-03-23T16:37:14.455+00:00',
                  id: 'dev:policy:conjur/authn-ldap/test',
                  owner: 'dev:user:admin',
                  permissions: [],
                  policy: 'dev:policy:root',
                  policy_versions: [],
                },
              ],
            }),
        )
        .meta({
          examples: [
            [
              {
                annotations: [],
                created_at: '2021-03-23T16:37:14.455+00:00',
                id: 'dev:policy:conjur/authn-ldap/test',
                owner: 'dev:user:admin',
                permissions: [],
                policy: 'dev:policy:root',
                policy_versions: [],
              },
            ],
          ],
        }),
    ),
  getResourcesAccount: oc
    .route({
      method: 'GET',
      path: '/resources/{account}',
      tags: ['resources'],
      summary: 'Lists resources within an organization account.',
      description:
        'Lists resources within an organization account.\n\nIf a `kind` query parameter is given, narrows results to only resources of that kind.\n\nIf a `limit` is given, returns no more than that number of results. Providing an `offset`\nskips a number of resources before returning the rest. In addition, providing an `offset`\nwill give `limit` a default value of 10 if none other is provided. These two parameters\ncan be combined to page through results.\n\nIf the parameter `count` is `true`, returns only the number of items in the list.\n\n##### Text search\n\nIf the `search` parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weighs results so that those\nwith matching id or a matching value of an annotation called `name` appear first, then those with\nanother matching annotation value, and finally those with a matching  `kind`.\n',
    })
    .input(
      z.object({
        account: AccountNameSchema,
        kind: KindSchema.exactOptional(),
        search: Paths1resourcesGetParameters2Schema.exactOptional(),
        offset: OffsetSchema.exactOptional(),
        limit: LimitSchema.exactOptional(),
        count: CountSchema.exactOptional(),
        role: RoleTypeSchema.exactOptional(),
        acting_as: RoleTypeSchema.exactOptional(),
      }),
    ),
  getResourcesAccountKind: oc
    .route({
      method: 'GET',
      path: '/resources/{account}/{kind}',
      tags: ['resources'],
      summary: 'Lists resources of the same kind within an organization account.',
      description:
        'Lists resources of the same kind within an organization account.\n\nKinds of resources include: policy, user, host, group, layer, or variable\n\nIf a `limit` is given, returns no more than that number of results.\nProviding an `offset` skips a number of resources before returning the rest.\nIn addition, providing an `offset` will give `limit` a default value of 10 if\nnone other is provided. These two parameters can be combined to page through results.\n\nIf the parameter `count` is `true`, returns only the number of items in the list.\n\n##### Text search\n\nIf the `search` parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weighs results so that those\nwith matching id or a matching value of an annotation called `name` appear first, then those with\nanother matching annotation value, and finally those with a matching  `kind`.\n',
    })
    .input(
      z.object({
        account: AccountNameSchema,
        kind: KindSchema,
        search: Paths1resourcesGetParameters2Schema.exactOptional(),
        offset: OffsetSchema.exactOptional(),
        limit: LimitSchema.exactOptional(),
        count: CountSchema.exactOptional(),
        role: RoleTypeSchema.exactOptional(),
        acting_as: RoleTypeSchema.exactOptional(),
      }),
    ),
  getResourcesAccountKindIdentifier: oc
    .route({
      method: 'GET',
      path: '/resources/{account}/{kind}/{identifier}',
      tags: ['resources'],
      summary: 'Shows a description of a single resource.',
      description:
        'Details about a single resource.\n\nIf `permitted_roles` and `privilege` are given, Conjur lists the\nroles with the specified privilege on the resource.\n\nIf `check`, `privilege` and `role` are given, Conjur checks if the\nspecified role has the privilege on the resource.\n\nIf `permitted_roles` and `check` are both given, Conjur responds to the `check` call ONLY.\n\n##### Permissions Required\n',
      successDescription:
        'The response body contains the list of role memberships or permitted roles',
    })
    .input(
      z.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        permitted_roles: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        privilege: z
          .string()
          .min(1)
          .meta({
            description: 'Denotes a type of permission allowed on a resource',
            examples: ['execute'],
          })
          .exactOptional(),
        check: z
          .stringbool()
          .meta({
            description: 'Checks whether a role has a privilege on a resource.',
            examples: [true],
          })
          .exactOptional(),
        role: RoleTypeSchema.exactOptional(),
      }),
    )
    .output(z.lazy(() => Paths1resourcesGetResponses200ContentApplication1jsonSchemaItems)),
  getRolesAccountKindIdentifier: oc
    .route({
      method: 'GET',
      path: '/roles/{account}/{kind}/{identifier}',
      tags: ['roles'],
      summary: 'Get role information',
      description:
        'Gets detailed information about a specific role, including the role members.\n\nIf a role A is granted to a role B, then role A is said to have role B as a member.\nThese relationships are described in the “members” portion of the returned JSON.\n\n##### Listing members\n\nIf `members` is provided, you will get the members of a role.\n\nIf a `kind` query parameter is given, narrows results to only resources of that kind.\n\nIf a `limit` is given, returns no more than that number of results. Providing an `offset`\nskips a number of resources before returning the rest. In addition, providing an `offset`\nwill give limit a default value of 10 if none other is provided. These two parameters\ncan be combined to page through results.\n\nIf the parameter `count` is true, returns only the number of items in the list.\n\n##### Text search\n\nIf the search parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weights results so that\nthose with matching id or a matching value of an annotation called name appear first, then\nthose with another matching annotation value, and finally those with a matching kind.\n\n##### Parameter Priority\n\nIf Conjur is given any combination of optional parameters, it responds with ONLY results\nfor the parameter of the highest priority.\n\n1. `graph`\n2. `all`\n3. `memberships`\n4. `members`\n',
      successDescription: 'The response body contains the requested role(s)/member(s)',
    })
    .input(
      z.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        all: z.string().exactOptional(),
        memberships: z.string().exactOptional(),
        members: z.string().exactOptional(),
        offset: OffsetSchema.exactOptional(),
        limit: LimitSchema.exactOptional(),
        count: CountSchema.exactOptional(),
        search: z
          .string()
          .min(1)
          .meta({ examples: ['user'] })
          .exactOptional(),
        graph: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({})
        .meta({
          examples: [
            { created_at: '2020-12-31:12:34:56.789+00:00', id: 'myorg:user:admin', members: [] },
          ],
        }),
    ),
  postRolesAccountKindIdentifier: oc
    .route({
      method: 'POST',
      path: '/roles/{account}/{kind}/{identifier}',
      tags: ['roles'],
      summary: 'Update or modify an existing role membership',
      description:
        'Updates or modifies an existing role membership.\n\nIf a role A is granted to a role B, then role A is said to have role B as a member.\nThese relationships are described in the “members” portion of the returned JSON.\n\nWhen the `members` query parameter is provided, you will get the members of a role.\n\nWhen the `members` and `member` query parameters are provided, the role specfified by\n`member` will be added as a member of the role specified in the endpoint URI.\n',
      successStatus: 204,
      successDescription: 'Member was added to role successfully',
    })
    .input(
      z.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        members: z.string(),
        member: RoleTypeSchema,
      }),
    ),
  deleteRolesAccountKindIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/roles/{account}/{kind}/{identifier}',
      tags: ['roles'],
      summary: 'Deletes an existing role membership',
      description:
        'Deletes an existing role membership.\n\nIf a role A is granted to a role B, then role A is said to have role B as a member.\nThese relationships are described in the “members” portion of the returned JSON.\n\nWhen the `members` query parameter is provided, you will get the members of a role.\n\nWhen the `members` and `member` query parameters are provided, the role specfified by\n`member` will be removed as a member of the role specified in the endpoint URI.\n',
      successStatus: 204,
      successDescription: 'Member was deleted from role successfully',
    })
    .input(
      z.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        members: z.string(),
        member: RoleTypeSchema,
      }),
    ),
  getSecrets: oc
    .route({
      method: 'GET',
      path: '/secrets',
      tags: ['secrets'],
      summary: 'Fetch multiple secrets',
      description:
        'Fetches multiple secret values in one invocation. It’s faster to fetch secrets in batches than to fetch them one at a time.',
      successDescription: 'The batch secret values',
    })
    .input(
      z.object({
        variable_ids: z
          .string()
          .meta({
            description:
              'Comma-delimited, URL-encoded resource identifiers.\n\n##### Resources IDs encoding:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
            examples: ['myorg:variable:secret1,myorg:variable:secret1'],
          }),
      }),
    )
    .output(
      z
        .object({})
        .meta({
          examples: [
            { 'myorg:variable:secret1': 'secret1Value', 'myorg:variable:secret2': 'secret2Value' },
          ],
        }),
    ),
  getSecretsAccountKindIdentifier: oc
    .route({
      method: 'GET',
      path: '/secrets/{account}/{kind}/{identifier}',
      tags: ['secrets'],
      summary: 'Fetches the value of a secret from the specified Secret.',
      description:
        'Fetches the value of a secret from the specified Secret. The latest version\nwill be retrieved unless the version parameter is specified. The twenty most recent secret versions are retained.\n\nThe secret data is returned in the response body.\n\nNote: Conjur will allow you to add a secret to any resource, but the best practice is to store\nand retrieve secret data only using Secret resources.\n',
      successDescription: 'The secret value was added successfully',
    })
    .input(
      z.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        version: ResourceVersionSchema.exactOptional(),
      }),
    ),
  postSecretsAccountKindIdentifier: oc
    .route({
      method: 'POST',
      path: '/secrets/{account}/{kind}/{identifier}',
      tags: ['secrets'],
      summary: 'Creates a secret value within the specified variable.',
      description:
        'Creates a secret value within the specified Secret.\n\n\nNote: Conjur will allow you to add a secret to any resource, but the\nbest practice is to store and retrieve secret data only using Secret resources.\n',
      successStatus: 201,
      successDescription: 'The secret value was added successfully',
    })
    .input(
      z.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        expirations: z.string().exactOptional(),
      }),
    ),
  getWhoami: oc
    .route({
      method: 'GET',
      path: '/whoami',
      tags: ['status'],
      summary: 'Provides information about the client making an API request.',
      description:
        'WhoAmI provides information about the client making an API request.\nIt can be used to help troubleshoot configuration by verifying authentication\nand the client IP address for audit and network access restrictions.\nFor more information, see Host Attributes.\n',
      successDescription: 'Details about the client making the request',
    })
    .output(
      z
        .object({
          account: z
            .string()
            .meta({
              description: 'The account attribute of the client provided access token.',
              examples: ['dev'],
            })
            .exactOptional(),
          client_ip: z
            .string()
            .meta({
              description:
                'The request client IP address as determined by Conjur. This same IP address appears in application logs and audit logs.',
              examples: ['127.0.0.1'],
            })
            .exactOptional(),
          token_issued_at: z
            .string()
            .meta({
              description:
                'The issued timestamp, that is, when the provided access token was created (iat field in the JWT)',
              examples: ['2017-08-04T22:27:20+00:00'],
            })
            .exactOptional(),
          user_agent: z
            .string()
            .meta({
              description: 'The incoming request HTTP user agent header.',
              examples: [
                'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/87.0.4280.88 Safari/537.36',
              ],
            })
            .exactOptional(),
          username: z
            .string()
            .meta({
              description: 'The username attribute of the provided access token.',
              examples: ['admin'],
            })
            .exactOptional(),
        })
        .meta({ description: 'Information about the client making a request' }),
    ),
  patchAuthenticatorAccount: oc
    .route({
      method: 'PATCH',
      path: '/{authenticator}/{account}',
      tags: ['authentication'],
      summary: 'Enables or disables authenticator defined without service_id.',
      description:
        'Allows you to either enable or disable a given authenticator that does not have service_id (For example: authn-gcp).\n\nWhen you enable or disable an authenticator via this\nendpoint, the status of the authenticator is stored\nin the Conjur database. The enablement status of the authenticator\nservice may be overridden by setting the `CONJUR_AUTHENTICATORS`\nenvironment variable on the Conjur server; in the case where this\nenvironment variable is set, the database record of whether the\nauthenticator service is enabled will be ignored.\n\n**This endpoint is part of an early implementation of support for enabling Conjur\nauthenticators via the API, and is currently available at the Community\n(or early alpha) level. This endpoint is still subject to breaking\nchanges in the future.**\n',
      successStatus: 204,
      successDescription: 'The config was updated properly',
    })
    .input(
      z.object({
        authenticator: z.enum([
          'authn-iam',
          'authn-oidc',
          'authn-ldap',
          'authn-k8s',
          'authn-gcp',
          'authn-azure',
          'authn-jwt',
        ]),
        account: z.string(),
      }),
    ),
  patchAuthenticatorServiceIdAccount: oc
    .route({
      method: 'PATCH',
      path: '/{authenticator}/{service_id}/{account}',
      tags: ['authentication'],
      summary: 'Enables or disables authenticator service instances.',
      description:
        'Allows you to either enable or disable a given authenticator\nservice instance.\n\nWhen you enable or disable an authenticator service instance via this\nendpoint, the status of the authenticator service instance is stored\nin the Conjur database. The enablement status of the authenticator\nservice instance may be overridden by setting the `CONJUR_AUTHENTICATORS`\nenvironment variable on the Conjur server; in the case where this\nenvironment variable is set, the database record of whether the\nauthenticator service instance is enabled will be ignored.\n\n**This endpoint is part of an early implementation of support for enabling Conjur\nauthenticators via the API, and is currently available at the Community\n(or early alpha) level. This endpoint is still subject to breaking\nchanges in the future.**\n',
      successStatus: 204,
      successDescription: 'The config was updated properly',
    })
    .input(
      z.object({
        authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
        service_id: z.string(),
        account: z.string(),
      }),
    ),
  getAuthenticatorServiceIdAccountStatus: oc
    .route({
      method: 'GET',
      path: '/{authenticator}/{service_id}/{account}/status',
      tags: ['status'],
      summary: 'Details whether an authentication service has been configured properly',
      description:
        'Once the status webservice has been properly configured and the relevant user\ngroups have been given permissions to access the status webservice, the\nusers in those groups can check the status of the authenticator.\n\nSupported Authenticators:\n  - Azure\n  - OIDC\n\nNot Supported:\n  - AWS IAM\n  - Kubernetes\n  - LDAP\n\nSee [Conjur Documentation](https://docs.conjur.org/Latest/en/Content/Integrations/Authn-status.htm)\nfor details on setting up the authenticator status webservice.\n',
      successDescription: 'The response contains info about the result',
    })
    .input(z.object({ authenticator: z.string(), service_id: z.string(), account: z.string() }))
    .output(
      z.object({
        error: z
          .string()
          .meta({
            description: 'The error message if there was an error',
            examples: [
              "#<Errors::Authentication::AuthenticatorNotFound: CONJ00001E Authenticator 'authn-oidc' is not implemented in Conjur>",
            ],
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description: "The status of the endpoint, 'error' if there was an error",
            examples: ['error'],
          }),
      }),
    ),
}
