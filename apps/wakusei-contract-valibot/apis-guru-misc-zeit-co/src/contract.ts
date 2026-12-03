import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { WebhookSchema } from './components'

export const contract = {
  getV1IntegrationsWebhooks: oc
    .route({
      method: 'GET',
      path: '/v1/integrations/webhooks',
      tags: ['webhooks'],
      summary: 'Get a list of existent webhooks',
    })
    .input(v.object({ teamId: v.optional(v.string()) }))
    .output(
      v.pipe(v.array(WebhookSchema), v.description('An Array of webhooks for the given account')),
    ),
  postV1IntegrationsWebhooks: oc
    .route({
      method: 'POST',
      path: '/v1/integrations/webhooks',
      tags: ['webhooks'],
      summary: 'Create a new webhook',
      successStatus: 201,
    })
    .input(
      v.object({
        teamId: v.optional(v.string()),
        name: v.pipe(v.string(), v.description('A name to assign to the webhook')),
        url: v.pipe(v.string(), v.description('The URL ZEIT will post to when events happen')),
      }),
    )
    .output(WebhookSchema),
  deleteV1IntegrationsWebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/v1/integrations/webhooks/:id',
      tags: ['webhooks'],
      summary: 'Remove a webhook by id',
      successStatus: 204,
    })
    .input(v.object({ teamId: v.optional(v.string()) })),
  getV4Domains: oc
    .route({
      method: 'GET',
      path: '/v4/domains',
      tags: ['domains'],
      summary: 'Gets a list of domains registered for the authenticating user.',
    })
    .input(v.object({ teamId: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.object({
          domains: v.pipe(
            v.array(
              v.object({
                boughtAt: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
                  ),
                ),
                cdnEnabled: v.pipe(
                  v.boolean(),
                  v.description('Wether the Cloudfare CDN is enabled for the domain or not'),
                ),
                createdAt: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('A timestamp that shows when the domain was created'),
                ),
                expiresAt: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description("The expiration date for the domain in case it's in ZEIT"),
                ),
                id: v.pipe(v.string(), v.description('The unique identifier of the domain.')),
                intendedNameservers: v.pipe(
                  v.array(
                    v.pipe(v.string(), v.description('An intended nameserver for the domain')),
                  ),
                  v.description(
                    'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
                  ),
                ),
                name: v.pipe(v.string(), v.description('The domain name including the TLD')),
                nameservers: v.pipe(
                  v.array(v.pipe(v.string(), v.description('A nameserver the domain has set'))),
                  v.description('The current nameservers we have detected for the domain'),
                ),
                nsVerifiedAt: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'The timestamp of the last time the domain was verified using Nameservers',
                  ),
                ),
                orderedAt: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description(
                      'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
                    ),
                  ),
                ),
                serviceType: v.pipe(
                  v.picklist(['zeit.world', 'external', 'na']),
                  v.description('Indicates the current DNS service the domain is using'),
                ),
                transferredAt: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description(
                      'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
                    ),
                  ),
                ),
                txtVerifiedAt: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'The timestamp of the last time the domain was verified using a TXT record',
                  ),
                ),
                verificationRecord: v.pipe(
                  v.string(),
                  v.description(
                    'Indicates the verification record that should be used to verify the domain using a TXT record',
                  ),
                ),
                verified: v.pipe(
                  v.boolean(),
                  v.description('Indicates if the domain ownership was already verified'),
                ),
              }),
            ),
            v.description('An Array of domains for the given account'),
          ),
        }),
        v.metadata({
          examples: [
            {
              domains: [
                {
                  boughtAt: 1549492066000,
                  cdnEnabled: false,
                  createdAt: 1549492062697,
                  expiresAt: 1581033599000,
                  id: 'Qmf2RSrNz5sqt6nznp4JpAyXgT6pY65qwJJn8gESt2iKoi',
                  intendedNameservers: [
                    'b.zeit-world.co.uk',
                    'c.zeit-world.org',
                    'e.zeit-world.com',
                    'f.zeit-world.net',
                  ],
                  name: 'zeit.rocks',
                  nameservers: [
                    'f.zeit-world.net',
                    'e.zeit-world.com',
                    'b.zeit-world.co.uk',
                    'c.zeit-world.org',
                  ],
                  nsVerifiedAt: 1549492417256,
                  orderedAt: 1549492057859,
                  serviceType: 'zeit.world',
                  txtVerifiedAt: null,
                  verificationRecord: 'QmReErtvkKUkogSYEAFJCQVPboxRcrCygaFG8xUKinurD4',
                  verified: true,
                },
              ],
            },
          ],
        }),
      ),
    ),
  getV4DomainsName: oc
    .route({
      method: 'GET',
      path: '/v4/domains/{name}',
      tags: ['domains'],
      summary: 'Get a domain for the authenticated user by name',
    })
    .input(v.object({ name: v.string(), teamId: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.object({
          domain: v.pipe(
            v.object({
              aliases: v.pipe(
                v.array(
                  v.object({
                    alias: v.string(),
                    created: v.pipe(v.number(), v.integer()),
                    id: v.string(),
                  }),
                ),
                v.description('Collection of aliases where the domain is used.'),
              ),
              boughtAt: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
                ),
              ),
              cdnEnabled: v.pipe(
                v.boolean(),
                v.description('Wether the Cloudfare CDN is enabled for the domain or not'),
              ),
              certs: v.pipe(
                v.array(
                  v.object({
                    cns: v.array(v.string()),
                    created: v.pipe(v.number(), v.integer()),
                    id: v.string(),
                  }),
                ),
                v.description('Collection of certs for the domain'),
              ),
              createdAt: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('A timestamp that shows when the domain was created'),
              ),
              creator: v.pipe(
                v.object({
                  customerId: v.optional(v.string()),
                  email: v.string(),
                  id: v.string(),
                  isDomainReseller: v.optional(v.boolean()),
                  username: v.string(),
                }),
                v.description('Information about who added the domain'),
              ),
              expiresAt: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description("The expiration date for the domain in case it's in ZEIT"),
              ),
              id: v.pipe(v.string(), v.description('The unique identifier of the domain.')),
              intendedNameservers: v.pipe(
                v.array(v.pipe(v.string(), v.description('An intended nameserver for the domain'))),
                v.description(
                  'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
                ),
              ),
              name: v.pipe(v.string(), v.description('The domain name including the TLD')),
              nameservers: v.pipe(
                v.array(v.pipe(v.string(), v.description('A nameserver the domain has set'))),
                v.description('The current nameservers we have detected for the domain'),
              ),
              nsVerifiedAt: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'The timestamp of the last time the domain was verified using Nameservers',
                ),
              ),
              orderedAt: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
                  ),
                ),
              ),
              serviceType: v.pipe(
                v.picklist(['zeit.world', 'external', 'na']),
                v.description('Indicates the current DNS service the domain is using'),
              ),
              suffix: v.pipe(
                v.boolean(),
                v.description(
                  'Tells if the domain is being used as a custom suffix for the user or team',
                ),
              ),
              transferredAt: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
                  ),
                ),
              ),
              txtVerifiedAt: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'The timestamp of the last time the domain was verified using a TXT record',
                ),
              ),
              verificationRecord: v.pipe(
                v.string(),
                v.description(
                  'Indicates the verification record that should be used to verify the domain using a TXT record',
                ),
              ),
              verified: v.pipe(
                v.boolean(),
                v.description('Indicates if the domain ownership was already verified'),
              ),
            }),
            v.description('The domain information'),
          ),
        }),
        v.metadata({
          examples: [
            {
              domain: {
                aliases: [],
                boughtAt: null,
                cdnEnabled: false,
                certs: [],
                createdAt: 1544658552174,
                creator: {
                  customerId: 'cus_COxSxT1ysva5Xa',
                  email: 'demo@zeit.co',
                  id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                  username: 'zeit_user',
                },
                expiresAt: null,
                id: 'EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1',
                intendedNameservers: [
                  'a.zeit-world.co.uk',
                  'c.zeit-world.org',
                  'd.zeit-world.com',
                  'f.zeit-world.net',
                ],
                name: 'my-zeit-domain.website',
                nameservers: ['ns1.nameserver.net', 'ns2.nameserver.net'],
                nsVerifiedAt: null,
                serviceType: 'external',
                suffix: false,
                txtVerifiedAt: null,
                verificationRecord: 'YMc9dEJKbAncYtTqSH8dp1j5NXycfEzyjkzBJ3m3UGwR43',
                verified: false,
              },
            },
          ],
        }),
      ),
    ),
}
