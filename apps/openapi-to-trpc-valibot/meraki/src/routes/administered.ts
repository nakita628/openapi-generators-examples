import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const administeredRouter = t.router({
  getAdministeredIdentitiesMe: t.procedure
    .output(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Username')),
          email: v.pipe(v.string(), v.description('User email')),
          lastUsedDashboardAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Last seen active on Dashboard UI'),
          ),
          authentication: v.pipe(
            v.partial(
              v.object({
                mode: v.pipe(v.string(), v.description('Authentication mode')),
                api: v.pipe(
                  v.partial(
                    v.object({
                      key: v.pipe(
                        v.partial(
                          v.object({
                            created: v.pipe(
                              v.boolean(),
                              v.description('If API key is created for this user'),
                            ),
                          }),
                        ),
                        v.description('API key'),
                      ),
                    }),
                  ),
                  v.description('API authentication'),
                ),
                twoFactor: v.pipe(
                  v.partial(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('If twoFactor authentication is enabled for this user'),
                      ),
                    }),
                  ),
                  v.description('TwoFactor authentication'),
                ),
                saml: v.pipe(
                  v.partial(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('If SAML authentication is enabled for this user'),
                      ),
                    }),
                  ),
                  v.description('SAML authentication'),
                ),
              }),
            ),
            v.description('Authentication info'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredIdentitiesMeApiKeys: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            suffix: v.pipe(v.string(), v.description('Last 4 characters of the API key')),
            createdAt: v.pipe(v.string(), v.description('Date that the API key was created')),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredIdentitiesMeApiKeysGenerate: t.procedure
    .output(
      v.partial(
        v.object({
          key: v.pipe(
            v.string(),
            v.description(
              'API key in plaintext. This value will not be accessible outside of key generation',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredIdentitiesMeApiKeysSuffixRevoke: t.procedure
    .input(v.object({ suffix: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredLicensingSubscriptionEntitlements: t.procedure
    .input(
      v.partial(
        v.object({
          skus: v.array(v.string()),
          subscriptionType: v.picklist(['termed', 'unified']),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          sku: v.pipe(v.string(), v.description('The SKU identifier of the entitlement')),
          name: v.pipe(v.string(), v.description('The user-facing name of the entitlement')),
          productType: v.pipe(v.string(), v.description('The product type of the entitlement')),
          productClass: v.pipe(
            v.string(),
            v.description('The product class associated with the entitlement'),
          ),
          featureTier: v.pipe(
            v.string(),
            v.description('The feature tier associated with the entitlement (null for add-ons)'),
          ),
          isAddOn: v.pipe(
            v.boolean(),
            v.description('Whether or not the entitlement is an add-on'),
          ),
          isFree: v.pipe(
            v.boolean(),
            v.description('Whether or not the entitlement is granted for free'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredLicensingSubscriptionSubscriptions: t.procedure
    .input(
      v.object({
        perPage: v.optional(v.pipe(v.number(), v.integer())),
        startingAfter: v.optional(v.string()),
        endingBefore: v.optional(v.string()),
        subscriptionIds: v.optional(v.array(v.string())),
        organizationIds: v.array(v.string()),
        statuses: v.optional(
          v.array(v.picklist(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance'])),
        ),
        productTypes: v.optional(
          v.array(
            v.picklist([
              'appliance',
              'camera',
              'campusGateway',
              'cellularGateway',
              'secureConnect',
              'sensor',
              'switch',
              'systemsManager',
              'wireless',
              'wirelessController',
            ]),
          ),
        ),
        skus: v.optional(v.array(v.string())),
        name: v.optional(v.string()),
        startDate: v.optional(
          v.union([
            v.partial(
              v.object({
                lt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values less than the given value',
                  ),
                ),
                gt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values greater than the given value',
                  ),
                ),
                lte: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values less than or equal to the given value',
                  ),
                ),
                gte: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values greater than or equal to the given value',
                  ),
                ),
                neq: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values not equal to the given value',
                  ),
                ),
              }),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ]),
        ),
        endDate: v.optional(
          v.union([
            v.partial(
              v.object({
                lt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values less than the given value',
                  ),
                ),
                gt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values greater than the given value',
                  ),
                ),
                lte: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values less than or equal to the given value',
                  ),
                ),
                gte: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values greater than or equal to the given value',
                  ),
                ),
                neq: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'comparative operator used to filter for all values not equal to the given value',
                  ),
                ),
              }),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ]),
        ),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            subscriptionId: v.pipe(v.string(), v.description("Subscription's ID")),
            name: v.pipe(v.string(), v.description('Subscription name')),
            description: v.pipe(v.string(), v.description('Subscription description')),
            status: v.pipe(
              v.picklist(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance']),
              v.description('Subscription status'),
            ),
            startDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Subscription start date'),
            ),
            endDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Subscription expiration date'),
            ),
            lastUpdatedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the subscription was last changed'),
            ),
            webOrderId: v.pipe(v.string(), v.description('Web order id')),
            type: v.pipe(
              v.picklist(['enterpriseAgreement', 'termed']),
              v.description('Subscription type'),
            ),
            smartAccount: v.pipe(
              v.partial(
                v.object({
                  status: v.pipe(v.string(), v.description('Subscription Smart Account status')),
                  account: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.description('Smart Account ID')),
                        name: v.pipe(v.string(), v.description('The name of the smart account')),
                        domain: v.pipe(
                          v.string(),
                          v.description('The domain of the Smart Account'),
                        ),
                      }),
                    ),
                    v.description('Smart Account data'),
                  ),
                }),
              ),
              v.description('Smart Account linkage information'),
            ),
            renewalRequested: v.pipe(
              v.boolean(),
              v.description('Whether a renewal has been requested for the subscription'),
            ),
            productTypes: v.pipe(
              v.array(
                v.picklist([
                  'accessManager',
                  'appliance',
                  'camera',
                  'cellularGateway',
                  'sensor',
                  'switch',
                  'systemsManager',
                  'wireless',
                ]),
              ),
              v.description('Products the subscription has entitlements for'),
            ),
            entitlements: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    sku: v.pipe(v.string(), v.description('SKU of the required product')),
                    seats: v.pipe(
                      v.partial(
                        v.object({
                          assigned: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of seats in use'),
                          ),
                          available: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of seats available for use'),
                          ),
                          limit: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Total number of seats provided by this subscription for this sku',
                            ),
                          ),
                        }),
                      ),
                      v.description('Seat distribution'),
                    ),
                  }),
                ),
              ),
              v.description('Entitlement info'),
            ),
            counts: v.pipe(
              v.partial(
                v.object({
                  seats: v.pipe(
                    v.partial(
                      v.object({
                        assigned: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of seats in use'),
                        ),
                        available: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of seats available for use'),
                        ),
                        limit: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Total number of seats provided by this subscription'),
                        ),
                      }),
                    ),
                    v.description('Seat distribution'),
                  ),
                  networks: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of networks bound to this subscription'),
                  ),
                  organizations: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of organizations bound to this subscription'),
                  ),
                }),
              ),
              v.description('Numeric breakdown of network, organizations, entitlement counts'),
            ),
            enterpriseAgreement: v.pipe(
              v.partial(
                v.object({
                  suites: v.pipe(
                    v.array(v.string()),
                    v.description('List of suites included. Empty for non-EA subscriptions.'),
                  ),
                }),
              ),
              v.description('enterprise agreement details'),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredLicensingSubscriptionSubscriptionsClaim: t.procedure
    .input(
      v.object({
        validate: v.optional(v.boolean()),
        claimKey: v.pipe(v.string(), v.description("The subscription's claim key")),
        organizationId: v.pipe(
          v.string(),
          v.description('The id of the organization claiming the subscription'),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Friendly name to identify the subscription')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Extra details or notes about the subscription')),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          subscriptionId: v.pipe(v.string(), v.description("Subscription's ID")),
          name: v.pipe(v.string(), v.description('Subscription name')),
          description: v.pipe(v.string(), v.description('Subscription description')),
          status: v.pipe(
            v.picklist(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance']),
            v.description('Subscription status'),
          ),
          startDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Subscription start date'),
          ),
          endDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Subscription expiration date'),
          ),
          lastUpdatedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the subscription was last changed'),
          ),
          webOrderId: v.pipe(v.string(), v.description('Web order id')),
          type: v.pipe(
            v.picklist(['enterpriseAgreement', 'termed']),
            v.description('Subscription type'),
          ),
          smartAccount: v.pipe(
            v.partial(
              v.object({
                status: v.pipe(v.string(), v.description('Subscription Smart Account status')),
                account: v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.description('Smart Account ID')),
                      name: v.pipe(v.string(), v.description('The name of the smart account')),
                      domain: v.pipe(v.string(), v.description('The domain of the Smart Account')),
                    }),
                  ),
                  v.description('Smart Account data'),
                ),
              }),
            ),
            v.description('Smart Account linkage information'),
          ),
          renewalRequested: v.pipe(
            v.boolean(),
            v.description('Whether a renewal has been requested for the subscription'),
          ),
          productTypes: v.pipe(
            v.array(
              v.picklist([
                'accessManager',
                'appliance',
                'camera',
                'cellularGateway',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
              ]),
            ),
            v.description('Products the subscription has entitlements for'),
          ),
          entitlements: v.pipe(
            v.array(
              v.partial(
                v.object({
                  sku: v.pipe(v.string(), v.description('SKU of the required product')),
                  seats: v.pipe(
                    v.partial(
                      v.object({
                        assigned: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of seats in use'),
                        ),
                        available: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of seats available for use'),
                        ),
                        limit: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Total number of seats provided by this subscription for this sku',
                          ),
                        ),
                      }),
                    ),
                    v.description('Seat distribution'),
                  ),
                }),
              ),
            ),
            v.description('Entitlement info'),
          ),
          counts: v.pipe(
            v.partial(
              v.object({
                seats: v.pipe(
                  v.partial(
                    v.object({
                      assigned: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of seats in use'),
                      ),
                      available: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of seats available for use'),
                      ),
                      limit: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total number of seats provided by this subscription'),
                      ),
                    }),
                  ),
                  v.description('Seat distribution'),
                ),
                networks: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of networks bound to this subscription'),
                ),
                organizations: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of organizations bound to this subscription'),
                ),
              }),
            ),
            v.description('Numeric breakdown of network, organizations, entitlement counts'),
          ),
          enterpriseAgreement: v.pipe(
            v.partial(
              v.object({
                suites: v.pipe(
                  v.array(v.string()),
                  v.description('List of suites included. Empty for non-EA subscriptions.'),
                ),
              }),
            ),
            v.description('enterprise agreement details'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredLicensingSubscriptionSubscriptionsClaimKeyValidate: t.procedure
    .input(
      v.pipe(
        v.object({ claimKey: v.pipe(v.string(), v.description("The subscription's claim key")) }),
        v.metadata({ examples: [{ claimKey: 'S2345-6789A-BCDEF-GHJKM' }] }),
      ),
    )
    .output(
      v.partial(
        v.object({
          subscriptionId: v.pipe(v.string(), v.description("Subscription's ID")),
          name: v.pipe(v.string(), v.description('Subscription name')),
          description: v.pipe(v.string(), v.description('Subscription description')),
          status: v.pipe(
            v.picklist(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance']),
            v.description('Subscription status'),
          ),
          startDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Subscription start date'),
          ),
          endDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Subscription expiration date'),
          ),
          lastUpdatedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the subscription was last changed'),
          ),
          webOrderId: v.pipe(v.string(), v.description('Web order id')),
          type: v.pipe(
            v.picklist(['enterpriseAgreement', 'termed']),
            v.description('Subscription type'),
          ),
          smartAccount: v.pipe(
            v.partial(
              v.object({
                status: v.pipe(v.string(), v.description('Subscription Smart Account status')),
                account: v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.description('Smart Account ID')),
                      name: v.pipe(v.string(), v.description('The name of the smart account')),
                      domain: v.pipe(v.string(), v.description('The domain of the Smart Account')),
                    }),
                  ),
                  v.description('Smart Account data'),
                ),
              }),
            ),
            v.description('Smart Account linkage information'),
          ),
          renewalRequested: v.pipe(
            v.boolean(),
            v.description('Whether a renewal has been requested for the subscription'),
          ),
          productTypes: v.pipe(
            v.array(
              v.picklist([
                'accessManager',
                'appliance',
                'camera',
                'cellularGateway',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
              ]),
            ),
            v.description('Products the subscription has entitlements for'),
          ),
          entitlements: v.pipe(
            v.array(
              v.partial(
                v.object({
                  sku: v.pipe(v.string(), v.description('SKU of the required product')),
                  seats: v.pipe(
                    v.partial(
                      v.object({
                        assigned: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of seats in use'),
                        ),
                        available: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of seats available for use'),
                        ),
                        limit: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Total number of seats provided by this subscription for this sku',
                          ),
                        ),
                      }),
                    ),
                    v.description('Seat distribution'),
                  ),
                }),
              ),
            ),
            v.description('Entitlement info'),
          ),
          counts: v.pipe(
            v.partial(
              v.object({
                seats: v.pipe(
                  v.partial(
                    v.object({
                      assigned: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of seats in use'),
                      ),
                      available: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of seats available for use'),
                      ),
                      limit: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total number of seats provided by this subscription'),
                      ),
                    }),
                  ),
                  v.description('Seat distribution'),
                ),
                networks: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of networks bound to this subscription'),
                ),
                organizations: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of organizations bound to this subscription'),
                ),
              }),
            ),
            v.description('Numeric breakdown of network, organizations, entitlement counts'),
          ),
          enterpriseAgreement: v.pipe(
            v.partial(
              v.object({
                suites: v.pipe(
                  v.array(v.string()),
                  v.description('List of suites included. Empty for non-EA subscriptions.'),
                ),
              }),
            ),
            v.description('enterprise agreement details'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredLicensingSubscriptionSubscriptionsComplianceStatuses: t.procedure
    .input(
      v.object({
        organizationIds: v.array(v.string()),
        subscriptionIds: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            subscription: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description("Subscription's ID")),
                  name: v.pipe(
                    v.string(),
                    v.description('Friendly name to identify the subscription'),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description(
                      'One of the following: "inactive" | "active" | "out_of_compliance" | "expired" | "canceled"',
                    ),
                  ),
                }),
              ),
              v.description('Subscription details'),
            ),
            violations: v.pipe(
              v.partial(
                v.object({
                  byProductClass: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          productClass: v.pipe(
                            v.string(),
                            v.description('Name of the product class'),
                          ),
                          gracePeriodEndsAt: v.pipe(
                            v.string(),
                            v.description('End date of the grace period in ISO 8601 format'),
                          ),
                          missing: v.pipe(
                            v.partial(
                              v.object({
                                entitlements: v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        sku: v.pipe(
                                          v.string(),
                                          v.description('SKU of the required product'),
                                        ),
                                        quantity: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Number required'),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.description('List of missing entitlements'),
                                ),
                              }),
                            ),
                            v.description('Missing entitlements details'),
                          ),
                        }),
                      ),
                    ),
                    v.description('List of violations by product class that are not compliance'),
                  ),
                }),
              ),
              v.description('Violations'),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredLicensingSubscriptionSubscriptionsSubscriptionIdBind: t.procedure
    .input(
      v.object({
        subscriptionId: v.string(),
        validate: v.optional(v.boolean()),
        networkIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of network ids to bind to the subscription'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          subscriptionId: v.pipe(v.string(), v.description('Subscription ID')),
          networks: v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('Network ID')),
                  name: v.pipe(v.string(), v.description('Network name')),
                }),
              ),
            ),
            v.description('Unbound networks'),
          ),
          errors: v.pipe(v.array(v.string()), v.description('Array of errors if failed')),
          insufficientEntitlements: v.pipe(
            v.array(
              v.partial(
                v.object({
                  sku: v.pipe(v.string(), v.description('SKU of the required product')),
                  quantity: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number required'),
                  ),
                }),
              ),
            ),
            v.description(
              'A list of entitlements required to successfully bind the networks to the subscription',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
