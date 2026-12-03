import * as v from 'valibot'

export const SiteVerificationWebResourceGettokenRequestSchema = v.partial(
  v.object({
    site: v.pipe(
      v.partial(
        v.object({
          identifier: v.pipe(
            v.string(),
            v.description(
              'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
            ),
          ),
        }),
      ),
      v.description('The site for which a verification token will be generated.'),
    ),
    verificationMethod: v.pipe(
      v.string(),
      v.description(
        "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
      ),
    ),
  }),
)

export type SiteVerificationWebResourceGettokenRequestSchema = v.InferOutput<
  typeof SiteVerificationWebResourceGettokenRequestSchema
>

export const SiteVerificationWebResourceGettokenResponseSchema = v.partial(
  v.object({
    method: v.pipe(
      v.string(),
      v.description(
        'The verification method to use in conjunction with this token. For FILE, the token should be placed in the top-level directory of the site, stored inside a file of the same name. For META, the token should be placed in the HEAD tag of the default page that is loaded for the site. For DNS, the token should be placed in a TXT record of the domain.',
      ),
    ),
    token: v.pipe(
      v.string(),
      v.description(
        'The verification token. The token must be placed appropriately in order for verification to succeed.',
      ),
    ),
  }),
)

export type SiteVerificationWebResourceGettokenResponseSchema = v.InferOutput<
  typeof SiteVerificationWebResourceGettokenResponseSchema
>

export const SiteVerificationWebResourceResourceSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
      ),
    ),
    owners: v.pipe(
      v.array(v.string()),
      v.description('The email addresses of all verified owners.'),
    ),
    site: v.pipe(
      v.partial(
        v.object({
          identifier: v.pipe(
            v.string(),
            v.description(
              'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description('The site type. Can be SITE or INET_DOMAIN (domain name).'),
          ),
        }),
      ),
      v.description('The address and type of a site that is verified or will be verified.'),
    ),
  }),
)

export type SiteVerificationWebResourceResourceSchema = v.InferOutput<
  typeof SiteVerificationWebResourceResourceSchema
>

export const SiteVerificationWebResourceListResponseSchema = v.partial(
  v.object({
    items: v.pipe(
      v.array(SiteVerificationWebResourceResourceSchema),
      v.description('The list of sites that are owned by the authenticated user.'),
    ),
  }),
)

export type SiteVerificationWebResourceListResponseSchema = v.InferOutput<
  typeof SiteVerificationWebResourceListResponseSchema
>
