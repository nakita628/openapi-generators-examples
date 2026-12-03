import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  SiteVerificationWebResourceGettokenResponseSchema,
  SiteVerificationWebResourceListResponseSchema,
  SiteVerificationWebResourceResourceSchema,
} from './components'

export const contract = {
  postToken: oc
    .route({
      method: 'POST',
      path: '/token',
      tags: ['webResource'],
      description: 'Get a verification token for placing on a website or domain.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        site: v.optional(
          v.pipe(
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
        ),
        verificationMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
            ),
          ),
        ),
      }),
    )
    .output(SiteVerificationWebResourceGettokenResponseSchema),
  getWebResource: oc
    .route({
      method: 'GET',
      path: '/webResource',
      tags: ['webResource'],
      description: 'Get the list of your verified websites and domains.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    )
    .output(SiteVerificationWebResourceListResponseSchema),
  postWebResource: oc
    .route({
      method: 'POST',
      path: '/webResource',
      tags: ['webResource'],
      description: 'Attempt verification of a website or domain.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        verificationMethod: v.string(),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
            ),
          ),
        ),
        owners: v.optional(
          v.pipe(v.array(v.string()), v.description('The email addresses of all verified owners.')),
        ),
        site: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(SiteVerificationWebResourceResourceSchema),
  getWebResourceId: oc
    .route({
      method: 'GET',
      path: '/webResource/{id}',
      tags: ['webResource'],
      description: 'Get the most current data for a website or domain.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    )
    .output(SiteVerificationWebResourceResourceSchema),
  putWebResourceId: oc
    .route({
      method: 'PUT',
      path: '/webResource/{id}',
      tags: ['webResource'],
      description: 'Modify the list of owners for your website or domain.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        owners: v.optional(
          v.pipe(v.array(v.string()), v.description('The email addresses of all verified owners.')),
        ),
        site: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(SiteVerificationWebResourceResourceSchema),
  deleteWebResourceId: oc
    .route({
      method: 'DELETE',
      path: '/webResource/{id}',
      tags: ['webResource'],
      description: 'Relinquish ownership of a website or domain.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
  patchWebResourceId: oc
    .route({
      method: 'PATCH',
      path: '/webResource/{id}',
      tags: ['webResource'],
      description:
        'Modify the list of owners for your website or domain. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.string(),
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        owners: v.optional(
          v.pipe(v.array(v.string()), v.description('The email addresses of all verified owners.')),
        ),
        site: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(SiteVerificationWebResourceResourceSchema),
}
