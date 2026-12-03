import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const administeredRouter = t.router({
  getAdministeredIdentitiesMe: t.procedure
    .output(
      z.object({
        name: z.string().meta({ description: 'Username' }).exactOptional(),
        email: z.string().meta({ description: 'User email' }).exactOptional(),
        lastUsedDashboardAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Last seen active on Dashboard UI' })
          .exactOptional(),
        authentication: z
          .object({
            mode: z.string().meta({ description: 'Authentication mode' }).exactOptional(),
            api: z
              .object({
                key: z
                  .object({
                    created: z
                      .boolean()
                      .meta({ description: 'If API key is created for this user' })
                      .exactOptional(),
                  })
                  .meta({ description: 'API key' })
                  .exactOptional(),
              })
              .meta({ description: 'API authentication' })
              .exactOptional(),
            twoFactor: z
              .object({
                enabled: z
                  .boolean()
                  .meta({ description: 'If twoFactor authentication is enabled for this user' })
                  .exactOptional(),
              })
              .meta({ description: 'TwoFactor authentication' })
              .exactOptional(),
            saml: z
              .object({
                enabled: z
                  .boolean()
                  .meta({ description: 'If SAML authentication is enabled for this user' })
                  .exactOptional(),
              })
              .meta({ description: 'SAML authentication' })
              .exactOptional(),
          })
          .meta({ description: 'Authentication info' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredIdentitiesMeApiKeys: t.procedure
    .output(
      z.array(
        z.object({
          suffix: z
            .string()
            .meta({ description: 'Last 4 characters of the API key' })
            .exactOptional(),
          createdAt: z
            .string()
            .meta({ description: 'Date that the API key was created' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredIdentitiesMeApiKeysGenerate: t.procedure
    .output(
      z.object({
        key: z
          .string()
          .meta({
            description:
              'API key in plaintext. This value will not be accessible outside of key generation',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredIdentitiesMeApiKeysSuffixRevoke: t.procedure
    .input(z.object({ suffix: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredLicensingSubscriptionEntitlements: t.procedure
    .input(
      z.object({
        skus: z.array(z.string()).exactOptional(),
        subscriptionType: z.enum(['termed', 'unified']).exactOptional(),
      }),
    )
    .output(
      z.object({
        sku: z
          .string()
          .meta({ description: 'The SKU identifier of the entitlement' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The user-facing name of the entitlement' })
          .exactOptional(),
        productType: z
          .string()
          .meta({ description: 'The product type of the entitlement' })
          .exactOptional(),
        productClass: z
          .string()
          .meta({ description: 'The product class associated with the entitlement' })
          .exactOptional(),
        featureTier: z
          .string()
          .meta({
            description: 'The feature tier associated with the entitlement (null for add-ons)',
          })
          .exactOptional(),
        isAddOn: z
          .boolean()
          .meta({ description: 'Whether or not the entitlement is an add-on' })
          .exactOptional(),
        isFree: z
          .boolean()
          .meta({ description: 'Whether or not the entitlement is granted for free' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredLicensingSubscriptionSubscriptions: t.procedure
    .input(
      z.object({
        perPage: z.int().exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        subscriptionIds: z.array(z.string()).exactOptional(),
        organizationIds: z.array(z.string()),
        statuses: z
          .array(z.enum(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance']))
          .exactOptional(),
        productTypes: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        skus: z.array(z.string()).exactOptional(),
        name: z.string().exactOptional(),
        startDate: z
          .xor([
            z.object({
              lt: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values less than the given value',
                })
                .exactOptional(),
              gt: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values greater than the given value',
                })
                .exactOptional(),
              lte: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values less than or equal to the given value',
                })
                .exactOptional(),
              gte: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values greater than or equal to the given value',
                })
                .exactOptional(),
              neq: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values not equal to the given value',
                })
                .exactOptional(),
            }),
            z.iso.datetime({ offset: true }),
          ])
          .exactOptional(),
        endDate: z
          .xor([
            z.object({
              lt: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values less than the given value',
                })
                .exactOptional(),
              gt: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values greater than the given value',
                })
                .exactOptional(),
              lte: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values less than or equal to the given value',
                })
                .exactOptional(),
              gte: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values greater than or equal to the given value',
                })
                .exactOptional(),
              neq: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values not equal to the given value',
                })
                .exactOptional(),
            }),
            z.iso.datetime({ offset: true }),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          subscriptionId: z.string().meta({ description: "Subscription's ID" }).exactOptional(),
          name: z.string().meta({ description: 'Subscription name' }).exactOptional(),
          description: z.string().meta({ description: 'Subscription description' }).exactOptional(),
          status: z
            .enum(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance'])
            .meta({ description: 'Subscription status' })
            .exactOptional(),
          startDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Subscription start date' })
            .exactOptional(),
          endDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Subscription expiration date' })
            .exactOptional(),
          lastUpdatedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the subscription was last changed' })
            .exactOptional(),
          webOrderId: z.string().meta({ description: 'Web order id' }).exactOptional(),
          type: z
            .enum(['enterpriseAgreement', 'termed'])
            .meta({ description: 'Subscription type' })
            .exactOptional(),
          smartAccount: z
            .object({
              status: z
                .string()
                .meta({ description: 'Subscription Smart Account status' })
                .exactOptional(),
              account: z
                .object({
                  id: z.string().meta({ description: 'Smart Account ID' }).exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'The name of the smart account' })
                    .exactOptional(),
                  domain: z
                    .string()
                    .meta({ description: 'The domain of the Smart Account' })
                    .exactOptional(),
                })
                .meta({ description: 'Smart Account data' })
                .exactOptional(),
            })
            .meta({ description: 'Smart Account linkage information' })
            .exactOptional(),
          renewalRequested: z
            .boolean()
            .meta({ description: 'Whether a renewal has been requested for the subscription' })
            .exactOptional(),
          productTypes: z
            .array(
              z.enum([
                'accessManager',
                'appliance',
                'camera',
                'cellularGateway',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
              ]),
            )
            .meta({ description: 'Products the subscription has entitlements for' })
            .exactOptional(),
          entitlements: z
            .array(
              z.object({
                sku: z
                  .string()
                  .meta({ description: 'SKU of the required product' })
                  .exactOptional(),
                seats: z
                  .object({
                    assigned: z
                      .int()
                      .meta({ description: 'Number of seats in use' })
                      .exactOptional(),
                    available: z
                      .int()
                      .meta({ description: 'Number of seats available for use' })
                      .exactOptional(),
                    limit: z
                      .int()
                      .meta({
                        description:
                          'Total number of seats provided by this subscription for this sku',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Seat distribution' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Entitlement info' })
            .exactOptional(),
          counts: z
            .object({
              seats: z
                .object({
                  assigned: z.int().meta({ description: 'Number of seats in use' }).exactOptional(),
                  available: z
                    .int()
                    .meta({ description: 'Number of seats available for use' })
                    .exactOptional(),
                  limit: z
                    .int()
                    .meta({ description: 'Total number of seats provided by this subscription' })
                    .exactOptional(),
                })
                .meta({ description: 'Seat distribution' })
                .exactOptional(),
              networks: z
                .int()
                .meta({ description: 'Number of networks bound to this subscription' })
                .exactOptional(),
              organizations: z
                .int()
                .meta({ description: 'Number of organizations bound to this subscription' })
                .exactOptional(),
            })
            .meta({
              description: 'Numeric breakdown of network, organizations, entitlement counts',
            })
            .exactOptional(),
          enterpriseAgreement: z
            .object({
              suites: z
                .array(z.string())
                .meta({ description: 'List of suites included. Empty for non-EA subscriptions.' })
                .exactOptional(),
            })
            .meta({ description: 'enterprise agreement details' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredLicensingSubscriptionSubscriptionsClaim: t.procedure
    .input(
      z.object({
        validate: z.boolean().exactOptional(),
        claimKey: z.string().meta({ description: "The subscription's claim key" }),
        organizationId: z
          .string()
          .meta({ description: 'The id of the organization claiming the subscription' }),
        name: z
          .string()
          .meta({ description: 'Friendly name to identify the subscription' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Extra details or notes about the subscription' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        subscriptionId: z.string().meta({ description: "Subscription's ID" }).exactOptional(),
        name: z.string().meta({ description: 'Subscription name' }).exactOptional(),
        description: z.string().meta({ description: 'Subscription description' }).exactOptional(),
        status: z
          .enum(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance'])
          .meta({ description: 'Subscription status' })
          .exactOptional(),
        startDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Subscription start date' })
          .exactOptional(),
        endDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Subscription expiration date' })
          .exactOptional(),
        lastUpdatedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the subscription was last changed' })
          .exactOptional(),
        webOrderId: z.string().meta({ description: 'Web order id' }).exactOptional(),
        type: z
          .enum(['enterpriseAgreement', 'termed'])
          .meta({ description: 'Subscription type' })
          .exactOptional(),
        smartAccount: z
          .object({
            status: z
              .string()
              .meta({ description: 'Subscription Smart Account status' })
              .exactOptional(),
            account: z
              .object({
                id: z.string().meta({ description: 'Smart Account ID' }).exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'The name of the smart account' })
                  .exactOptional(),
                domain: z
                  .string()
                  .meta({ description: 'The domain of the Smart Account' })
                  .exactOptional(),
              })
              .meta({ description: 'Smart Account data' })
              .exactOptional(),
          })
          .meta({ description: 'Smart Account linkage information' })
          .exactOptional(),
        renewalRequested: z
          .boolean()
          .meta({ description: 'Whether a renewal has been requested for the subscription' })
          .exactOptional(),
        productTypes: z
          .array(
            z.enum([
              'accessManager',
              'appliance',
              'camera',
              'cellularGateway',
              'sensor',
              'switch',
              'systemsManager',
              'wireless',
            ]),
          )
          .meta({ description: 'Products the subscription has entitlements for' })
          .exactOptional(),
        entitlements: z
          .array(
            z.object({
              sku: z.string().meta({ description: 'SKU of the required product' }).exactOptional(),
              seats: z
                .object({
                  assigned: z.int().meta({ description: 'Number of seats in use' }).exactOptional(),
                  available: z
                    .int()
                    .meta({ description: 'Number of seats available for use' })
                    .exactOptional(),
                  limit: z
                    .int()
                    .meta({
                      description:
                        'Total number of seats provided by this subscription for this sku',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Seat distribution' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Entitlement info' })
          .exactOptional(),
        counts: z
          .object({
            seats: z
              .object({
                assigned: z.int().meta({ description: 'Number of seats in use' }).exactOptional(),
                available: z
                  .int()
                  .meta({ description: 'Number of seats available for use' })
                  .exactOptional(),
                limit: z
                  .int()
                  .meta({ description: 'Total number of seats provided by this subscription' })
                  .exactOptional(),
              })
              .meta({ description: 'Seat distribution' })
              .exactOptional(),
            networks: z
              .int()
              .meta({ description: 'Number of networks bound to this subscription' })
              .exactOptional(),
            organizations: z
              .int()
              .meta({ description: 'Number of organizations bound to this subscription' })
              .exactOptional(),
          })
          .meta({ description: 'Numeric breakdown of network, organizations, entitlement counts' })
          .exactOptional(),
        enterpriseAgreement: z
          .object({
            suites: z
              .array(z.string())
              .meta({ description: 'List of suites included. Empty for non-EA subscriptions.' })
              .exactOptional(),
          })
          .meta({ description: 'enterprise agreement details' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredLicensingSubscriptionSubscriptionsClaimKeyValidate: t.procedure
    .input(
      z
        .object({ claimKey: z.string().meta({ description: "The subscription's claim key" }) })
        .meta({ examples: [{ claimKey: 'S2345-6789A-BCDEF-GHJKM' }] }),
    )
    .output(
      z.object({
        subscriptionId: z.string().meta({ description: "Subscription's ID" }).exactOptional(),
        name: z.string().meta({ description: 'Subscription name' }).exactOptional(),
        description: z.string().meta({ description: 'Subscription description' }).exactOptional(),
        status: z
          .enum(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance'])
          .meta({ description: 'Subscription status' })
          .exactOptional(),
        startDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Subscription start date' })
          .exactOptional(),
        endDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Subscription expiration date' })
          .exactOptional(),
        lastUpdatedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the subscription was last changed' })
          .exactOptional(),
        webOrderId: z.string().meta({ description: 'Web order id' }).exactOptional(),
        type: z
          .enum(['enterpriseAgreement', 'termed'])
          .meta({ description: 'Subscription type' })
          .exactOptional(),
        smartAccount: z
          .object({
            status: z
              .string()
              .meta({ description: 'Subscription Smart Account status' })
              .exactOptional(),
            account: z
              .object({
                id: z.string().meta({ description: 'Smart Account ID' }).exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'The name of the smart account' })
                  .exactOptional(),
                domain: z
                  .string()
                  .meta({ description: 'The domain of the Smart Account' })
                  .exactOptional(),
              })
              .meta({ description: 'Smart Account data' })
              .exactOptional(),
          })
          .meta({ description: 'Smart Account linkage information' })
          .exactOptional(),
        renewalRequested: z
          .boolean()
          .meta({ description: 'Whether a renewal has been requested for the subscription' })
          .exactOptional(),
        productTypes: z
          .array(
            z.enum([
              'accessManager',
              'appliance',
              'camera',
              'cellularGateway',
              'sensor',
              'switch',
              'systemsManager',
              'wireless',
            ]),
          )
          .meta({ description: 'Products the subscription has entitlements for' })
          .exactOptional(),
        entitlements: z
          .array(
            z.object({
              sku: z.string().meta({ description: 'SKU of the required product' }).exactOptional(),
              seats: z
                .object({
                  assigned: z.int().meta({ description: 'Number of seats in use' }).exactOptional(),
                  available: z
                    .int()
                    .meta({ description: 'Number of seats available for use' })
                    .exactOptional(),
                  limit: z
                    .int()
                    .meta({
                      description:
                        'Total number of seats provided by this subscription for this sku',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Seat distribution' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Entitlement info' })
          .exactOptional(),
        counts: z
          .object({
            seats: z
              .object({
                assigned: z.int().meta({ description: 'Number of seats in use' }).exactOptional(),
                available: z
                  .int()
                  .meta({ description: 'Number of seats available for use' })
                  .exactOptional(),
                limit: z
                  .int()
                  .meta({ description: 'Total number of seats provided by this subscription' })
                  .exactOptional(),
              })
              .meta({ description: 'Seat distribution' })
              .exactOptional(),
            networks: z
              .int()
              .meta({ description: 'Number of networks bound to this subscription' })
              .exactOptional(),
            organizations: z
              .int()
              .meta({ description: 'Number of organizations bound to this subscription' })
              .exactOptional(),
          })
          .meta({ description: 'Numeric breakdown of network, organizations, entitlement counts' })
          .exactOptional(),
        enterpriseAgreement: z
          .object({
            suites: z
              .array(z.string())
              .meta({ description: 'List of suites included. Empty for non-EA subscriptions.' })
              .exactOptional(),
          })
          .meta({ description: 'enterprise agreement details' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredLicensingSubscriptionSubscriptionsComplianceStatuses: t.procedure
    .input(
      z.object({
        organizationIds: z.array(z.string()),
        subscriptionIds: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          subscription: z
            .object({
              id: z.string().meta({ description: "Subscription's ID" }).exactOptional(),
              name: z
                .string()
                .meta({ description: 'Friendly name to identify the subscription' })
                .exactOptional(),
              status: z
                .string()
                .meta({
                  description:
                    'One of the following: "inactive" | "active" | "out_of_compliance" | "expired" | "canceled"',
                })
                .exactOptional(),
            })
            .meta({ description: 'Subscription details' })
            .exactOptional(),
          violations: z
            .object({
              byProductClass: z
                .array(
                  z.object({
                    productClass: z
                      .string()
                      .meta({ description: 'Name of the product class' })
                      .exactOptional(),
                    gracePeriodEndsAt: z
                      .string()
                      .meta({ description: 'End date of the grace period in ISO 8601 format' })
                      .exactOptional(),
                    missing: z
                      .object({
                        entitlements: z
                          .array(
                            z.object({
                              sku: z
                                .string()
                                .meta({ description: 'SKU of the required product' })
                                .exactOptional(),
                              quantity: z
                                .int()
                                .meta({ description: 'Number required' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'List of missing entitlements' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Missing entitlements details' })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description: 'List of violations by product class that are not compliance',
                })
                .exactOptional(),
            })
            .meta({ description: 'Violations' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredLicensingSubscriptionSubscriptionsSubscriptionIdBind: t.procedure
    .input(
      z.object({
        subscriptionId: z.string(),
        validate: z.boolean().exactOptional(),
        networkIds: z
          .array(z.string())
          .meta({ description: 'List of network ids to bind to the subscription' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        subscriptionId: z.string().meta({ description: 'Subscription ID' }).exactOptional(),
        networks: z
          .array(
            z.object({
              id: z.string().meta({ description: 'Network ID' }).exactOptional(),
              name: z.string().meta({ description: 'Network name' }).exactOptional(),
            }),
          )
          .meta({ description: 'Unbound networks' })
          .exactOptional(),
        errors: z
          .array(z.string())
          .meta({ description: 'Array of errors if failed' })
          .exactOptional(),
        insufficientEntitlements: z
          .array(
            z.object({
              sku: z.string().meta({ description: 'SKU of the required product' }).exactOptional(),
              quantity: z.int().meta({ description: 'Number required' }).exactOptional(),
            }),
          )
          .meta({
            description:
              'A list of entitlements required to successfully bind the networks to the subscription',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
