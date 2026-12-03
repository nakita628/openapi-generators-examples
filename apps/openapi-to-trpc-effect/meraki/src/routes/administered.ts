import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const administeredRouter = t.router({
  getAdministeredIdentitiesMe: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Username' })),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'User email' })),
          lastUsedDashboardAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Last seen active on Dashboard UI' }),
          ),
          authentication: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.String.annotate({ description: 'Authentication mode' }),
              ),
              api: Schema.optionalKey(
                Schema.Struct({
                  key: Schema.optionalKey(
                    Schema.Struct({
                      created: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'If API key is created for this user',
                        }),
                      ),
                    }).annotate({ description: 'API key' }),
                  ),
                }).annotate({ description: 'API authentication' }),
              ),
              twoFactor: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'If twoFactor authentication is enabled for this user',
                    }),
                  ),
                }).annotate({ description: 'TwoFactor authentication' }),
              ),
              saml: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'If SAML authentication is enabled for this user',
                    }),
                  ),
                }).annotate({ description: 'SAML authentication' }),
              ),
            }).annotate({ description: 'Authentication info' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredIdentitiesMeApiKeys: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            suffix: Schema.optionalKey(
              Schema.String.annotate({ description: 'Last 4 characters of the API key' }),
            ),
            createdAt: Schema.optionalKey(
              Schema.String.annotate({ description: 'Date that the API key was created' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredIdentitiesMeApiKeysGenerate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'API key in plaintext. This value will not be accessible outside of key generation',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredIdentitiesMeApiKeysSuffixRevoke: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ suffix: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredLicensingSubscriptionEntitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skus: Schema.optionalKey(Schema.Array(Schema.String)),
          subscriptionType: Schema.optionalKey(Schema.Literals(['termed', 'unified'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.optionalKey(
            Schema.String.annotate({ description: 'The SKU identifier of the entitlement' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The user-facing name of the entitlement' }),
          ),
          productType: Schema.optionalKey(
            Schema.String.annotate({ description: 'The product type of the entitlement' }),
          ),
          productClass: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The product class associated with the entitlement',
            }),
          ),
          featureTier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The feature tier associated with the entitlement (null for add-ons)',
            }),
          ),
          isAddOn: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether or not the entitlement is an add-on' }),
          ),
          isFree: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not the entitlement is granted for free',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredLicensingSubscriptionSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          subscriptionIds: Schema.optionalKey(Schema.Array(Schema.String)),
          organizationIds: Schema.Array(Schema.String),
          statuses: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance']),
            ),
          ),
          productTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          skus: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                lt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values less than the given value',
                  }),
                ),
                gt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values greater than the given value',
                  }),
                ),
                lte: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values less than or equal to the given value',
                  }),
                ),
                gte: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values greater than or equal to the given value',
                  }),
                ),
                neq: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values not equal to the given value',
                  }),
                ),
              }),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ]),
          ),
          endDate: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                lt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values less than the given value',
                  }),
                ),
                gt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values greater than the given value',
                  }),
                ),
                lte: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values less than or equal to the given value',
                  }),
                ),
                gte: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values greater than or equal to the given value',
                  }),
                ),
                neq: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'comparative operator used to filter for all values not equal to the given value',
                  }),
                ),
              }),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            subscriptionId: Schema.optionalKey(
              Schema.String.annotate({ description: "Subscription's ID" }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Subscription name' })),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'Subscription description' }),
            ),
            status: Schema.optionalKey(
              Schema.Literals([
                'active',
                'canceled',
                'expired',
                'inactive',
                'out_of_compliance',
              ]).annotate({ description: 'Subscription status' }),
            ),
            startDate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Subscription start date' }),
            ),
            endDate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Subscription expiration date' }),
            ),
            lastUpdatedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'When the subscription was last changed' }),
            ),
            webOrderId: Schema.optionalKey(Schema.String.annotate({ description: 'Web order id' })),
            type: Schema.optionalKey(
              Schema.Literals(['enterpriseAgreement', 'termed']).annotate({
                description: 'Subscription type',
              }),
            ),
            smartAccount: Schema.optionalKey(
              Schema.Struct({
                status: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Subscription Smart Account status' }),
                ),
                account: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Smart Account ID' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The name of the smart account' }),
                    ),
                    domain: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The domain of the Smart Account' }),
                    ),
                  }).annotate({ description: 'Smart Account data' }),
                ),
              }).annotate({ description: 'Smart Account linkage information' }),
            ),
            renewalRequested: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether a renewal has been requested for the subscription',
              }),
            ),
            productTypes: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'accessManager',
                  'appliance',
                  'camera',
                  'cellularGateway',
                  'sensor',
                  'switch',
                  'systemsManager',
                  'wireless',
                ]),
              ).annotate({ description: 'Products the subscription has entitlements for' }),
            ),
            entitlements: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  sku: Schema.optionalKey(
                    Schema.String.annotate({ description: 'SKU of the required product' }),
                  ),
                  seats: Schema.optionalKey(
                    Schema.Struct({
                      assigned: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of seats in use',
                        }),
                      ),
                      available: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of seats available for use',
                        }),
                      ),
                      limit: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Total number of seats provided by this subscription for this sku',
                        }),
                      ),
                    }).annotate({ description: 'Seat distribution' }),
                  ),
                }),
              ).annotate({ description: 'Entitlement info' }),
            ),
            counts: Schema.optionalKey(
              Schema.Struct({
                seats: Schema.optionalKey(
                  Schema.Struct({
                    assigned: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of seats in use',
                      }),
                    ),
                    available: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of seats available for use',
                      }),
                    ),
                    limit: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total number of seats provided by this subscription',
                      }),
                    ),
                  }).annotate({ description: 'Seat distribution' }),
                ),
                networks: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of networks bound to this subscription',
                  }),
                ),
                organizations: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of organizations bound to this subscription',
                  }),
                ),
              }).annotate({
                description: 'Numeric breakdown of network, organizations, entitlement counts',
              }),
            ),
            enterpriseAgreement: Schema.optionalKey(
              Schema.Struct({
                suites: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of suites included. Empty for non-EA subscriptions.',
                  }),
                ),
              }).annotate({ description: 'enterprise agreement details' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validate: Schema.optionalKey(Schema.Boolean),
          claimKey: Schema.String.annotate({ description: "The subscription's claim key" }),
          organizationId: Schema.String.annotate({
            description: 'The id of the organization claiming the subscription',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Friendly name to identify the subscription' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Extra details or notes about the subscription',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.optionalKey(
            Schema.String.annotate({ description: "Subscription's ID" }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Subscription name' })),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subscription description' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'active',
              'canceled',
              'expired',
              'inactive',
              'out_of_compliance',
            ]).annotate({ description: 'Subscription status' }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Subscription start date' }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Subscription expiration date' }),
          ),
          lastUpdatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the subscription was last changed' }),
          ),
          webOrderId: Schema.optionalKey(Schema.String.annotate({ description: 'Web order id' })),
          type: Schema.optionalKey(
            Schema.Literals(['enterpriseAgreement', 'termed']).annotate({
              description: 'Subscription type',
            }),
          ),
          smartAccount: Schema.optionalKey(
            Schema.Struct({
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'Subscription Smart Account status' }),
              ),
              account: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Smart Account ID' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The name of the smart account' }),
                  ),
                  domain: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The domain of the Smart Account' }),
                  ),
                }).annotate({ description: 'Smart Account data' }),
              ),
            }).annotate({ description: 'Smart Account linkage information' }),
          ),
          renewalRequested: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether a renewal has been requested for the subscription',
            }),
          ),
          productTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'accessManager',
                'appliance',
                'camera',
                'cellularGateway',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
              ]),
            ).annotate({ description: 'Products the subscription has entitlements for' }),
          ),
          entitlements: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                sku: Schema.optionalKey(
                  Schema.String.annotate({ description: 'SKU of the required product' }),
                ),
                seats: Schema.optionalKey(
                  Schema.Struct({
                    assigned: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of seats in use',
                      }),
                    ),
                    available: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of seats available for use',
                      }),
                    ),
                    limit: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Total number of seats provided by this subscription for this sku',
                      }),
                    ),
                  }).annotate({ description: 'Seat distribution' }),
                ),
              }),
            ).annotate({ description: 'Entitlement info' }),
          ),
          counts: Schema.optionalKey(
            Schema.Struct({
              seats: Schema.optionalKey(
                Schema.Struct({
                  assigned: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of seats in use',
                    }),
                  ),
                  available: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of seats available for use',
                    }),
                  ),
                  limit: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of seats provided by this subscription',
                    }),
                  ),
                }).annotate({ description: 'Seat distribution' }),
              ),
              networks: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of networks bound to this subscription',
                }),
              ),
              organizations: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of organizations bound to this subscription',
                }),
              ),
            }).annotate({
              description: 'Numeric breakdown of network, organizations, entitlement counts',
            }),
          ),
          enterpriseAgreement: Schema.optionalKey(
            Schema.Struct({
              suites: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'List of suites included. Empty for non-EA subscriptions.',
                }),
              ),
            }).annotate({ description: 'enterprise agreement details' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredLicensingSubscriptionSubscriptionsClaimKeyValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          claimKey: Schema.String.annotate({ description: "The subscription's claim key" }),
        }).annotate({ jsonSchemaExamples: [{ claimKey: 'S2345-6789A-BCDEF-GHJKM' }] }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.optionalKey(
            Schema.String.annotate({ description: "Subscription's ID" }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Subscription name' })),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subscription description' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'active',
              'canceled',
              'expired',
              'inactive',
              'out_of_compliance',
            ]).annotate({ description: 'Subscription status' }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Subscription start date' }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Subscription expiration date' }),
          ),
          lastUpdatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the subscription was last changed' }),
          ),
          webOrderId: Schema.optionalKey(Schema.String.annotate({ description: 'Web order id' })),
          type: Schema.optionalKey(
            Schema.Literals(['enterpriseAgreement', 'termed']).annotate({
              description: 'Subscription type',
            }),
          ),
          smartAccount: Schema.optionalKey(
            Schema.Struct({
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'Subscription Smart Account status' }),
              ),
              account: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Smart Account ID' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The name of the smart account' }),
                  ),
                  domain: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The domain of the Smart Account' }),
                  ),
                }).annotate({ description: 'Smart Account data' }),
              ),
            }).annotate({ description: 'Smart Account linkage information' }),
          ),
          renewalRequested: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether a renewal has been requested for the subscription',
            }),
          ),
          productTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'accessManager',
                'appliance',
                'camera',
                'cellularGateway',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
              ]),
            ).annotate({ description: 'Products the subscription has entitlements for' }),
          ),
          entitlements: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                sku: Schema.optionalKey(
                  Schema.String.annotate({ description: 'SKU of the required product' }),
                ),
                seats: Schema.optionalKey(
                  Schema.Struct({
                    assigned: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of seats in use',
                      }),
                    ),
                    available: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of seats available for use',
                      }),
                    ),
                    limit: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Total number of seats provided by this subscription for this sku',
                      }),
                    ),
                  }).annotate({ description: 'Seat distribution' }),
                ),
              }),
            ).annotate({ description: 'Entitlement info' }),
          ),
          counts: Schema.optionalKey(
            Schema.Struct({
              seats: Schema.optionalKey(
                Schema.Struct({
                  assigned: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of seats in use',
                    }),
                  ),
                  available: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of seats available for use',
                    }),
                  ),
                  limit: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of seats provided by this subscription',
                    }),
                  ),
                }).annotate({ description: 'Seat distribution' }),
              ),
              networks: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of networks bound to this subscription',
                }),
              ),
              organizations: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of organizations bound to this subscription',
                }),
              ),
            }).annotate({
              description: 'Numeric breakdown of network, organizations, entitlement counts',
            }),
          ),
          enterpriseAgreement: Schema.optionalKey(
            Schema.Struct({
              suites: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'List of suites included. Empty for non-EA subscriptions.',
                }),
              ),
            }).annotate({ description: 'enterprise agreement details' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredLicensingSubscriptionSubscriptionsComplianceStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationIds: Schema.Array(Schema.String),
          subscriptionIds: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            subscription: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: "Subscription's ID" }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Friendly name to identify the subscription',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'One of the following: "inactive" | "active" | "out_of_compliance" | "expired" | "canceled"',
                  }),
                ),
              }).annotate({ description: 'Subscription details' }),
            ),
            violations: Schema.optionalKey(
              Schema.Struct({
                byProductClass: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      productClass: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Name of the product class' }),
                      ),
                      gracePeriodEndsAt: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'End date of the grace period in ISO 8601 format',
                        }),
                      ),
                      missing: Schema.optionalKey(
                        Schema.Struct({
                          entitlements: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                sku: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'SKU of the required product',
                                  }),
                                ),
                                quantity: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Number required',
                                  }),
                                ),
                              }),
                            ).annotate({ description: 'List of missing entitlements' }),
                          ),
                        }).annotate({ description: 'Missing entitlements details' }),
                      ),
                    }),
                  ).annotate({
                    description: 'List of violations by product class that are not compliance',
                  }),
                ),
              }).annotate({ description: 'Violations' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          validate: Schema.optionalKey(Schema.Boolean),
          networkIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of network ids to bind to the subscription',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subscription ID' }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Network ID' })),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Network name' })),
              }),
            ).annotate({ description: 'Unbound networks' }),
          ),
          errors: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Array of errors if failed' }),
          ),
          insufficientEntitlements: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                sku: Schema.optionalKey(
                  Schema.String.annotate({ description: 'SKU of the required product' }),
                ),
                quantity: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Number required' }),
                ),
              }),
            ).annotate({
              description:
                'A list of entitlements required to successfully bind the networks to the subscription',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
