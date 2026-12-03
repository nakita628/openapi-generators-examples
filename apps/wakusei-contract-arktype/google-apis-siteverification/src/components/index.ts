import { type } from 'arktype'

export const SiteVerificationWebResourceGettokenRequestSchema = type({
  'site?': type({
    'identifier?': type('string').describe(
      'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
    ),
    'type?': type('string').describe(
      'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
    ),
  }).describe('The site for which a verification token will be generated.'),
  'verificationMethod?': type('string').describe(
    "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
  ),
})

export type SiteVerificationWebResourceGettokenRequestSchema =
  typeof SiteVerificationWebResourceGettokenRequestSchema.infer

export const SiteVerificationWebResourceGettokenResponseSchema = type({
  'method?': type('string').describe(
    'The verification method to use in conjunction with this token. For FILE, the token should be placed in the top-level directory of the site, stored inside a file of the same name. For META, the token should be placed in the HEAD tag of the default page that is loaded for the site. For DNS, the token should be placed in a TXT record of the domain.',
  ),
  'token?': type('string').describe(
    'The verification token. The token must be placed appropriately in order for verification to succeed.',
  ),
})

export type SiteVerificationWebResourceGettokenResponseSchema =
  typeof SiteVerificationWebResourceGettokenResponseSchema.infer

export const SiteVerificationWebResourceResourceSchema = type({
  'id?': type('string').describe(
    'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
  ),
  'owners?': type('string[]').describe('The email addresses of all verified owners.'),
  'site?': type({
    'identifier?': type('string').describe(
      'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
    ),
    'type?': type('string').describe('The site type. Can be SITE or INET_DOMAIN (domain name).'),
  }).describe('The address and type of a site that is verified or will be verified.'),
})

export type SiteVerificationWebResourceResourceSchema =
  typeof SiteVerificationWebResourceResourceSchema.infer

export const SiteVerificationWebResourceListResponseSchema = type({
  'items?': type(SiteVerificationWebResourceResourceSchema)
    .array()
    .describe('The list of sites that are owned by the authenticated user.'),
})

export type SiteVerificationWebResourceListResponseSchema =
  typeof SiteVerificationWebResourceListResponseSchema.infer
