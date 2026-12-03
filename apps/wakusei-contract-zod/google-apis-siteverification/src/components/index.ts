import * as z from 'zod'

export const SiteVerificationWebResourceGettokenRequestSchema = z.object({
  site: z
    .object({
      identifier: z
        .string()
        .meta({
          description:
            'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
        })
        .exactOptional(),
    })
    .meta({ description: 'The site for which a verification token will be generated.' })
    .exactOptional(),
  verificationMethod: z
    .string()
    .meta({
      description:
        "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
    })
    .exactOptional(),
})

export type SiteVerificationWebResourceGettokenRequestSchema = z.infer<
  typeof SiteVerificationWebResourceGettokenRequestSchema
>

export const SiteVerificationWebResourceGettokenResponseSchema = z.object({
  method: z
    .string()
    .meta({
      description:
        'The verification method to use in conjunction with this token. For FILE, the token should be placed in the top-level directory of the site, stored inside a file of the same name. For META, the token should be placed in the HEAD tag of the default page that is loaded for the site. For DNS, the token should be placed in a TXT record of the domain.',
    })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description:
        'The verification token. The token must be placed appropriately in order for verification to succeed.',
    })
    .exactOptional(),
})

export type SiteVerificationWebResourceGettokenResponseSchema = z.infer<
  typeof SiteVerificationWebResourceGettokenResponseSchema
>

export const SiteVerificationWebResourceResourceSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
    })
    .exactOptional(),
  owners: z
    .array(z.string())
    .meta({ description: 'The email addresses of all verified owners.' })
    .exactOptional(),
  site: z
    .object({
      identifier: z
        .string()
        .meta({
          description:
            'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
        })
        .exactOptional(),
      type: z
        .string()
        .meta({ description: 'The site type. Can be SITE or INET_DOMAIN (domain name).' })
        .exactOptional(),
    })
    .meta({ description: 'The address and type of a site that is verified or will be verified.' })
    .exactOptional(),
})

export type SiteVerificationWebResourceResourceSchema = z.infer<
  typeof SiteVerificationWebResourceResourceSchema
>

export const SiteVerificationWebResourceListResponseSchema = z.object({
  items: z
    .array(SiteVerificationWebResourceResourceSchema)
    .meta({ description: 'The list of sites that are owned by the authenticated user.' })
    .exactOptional(),
})

export type SiteVerificationWebResourceListResponseSchema = z.infer<
  typeof SiteVerificationWebResourceListResponseSchema
>
