import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetSsoTokenSchema } from '../components'

const t = initTRPC.create()

export const corporateRouter = t.router({
  postCorporateGroup: t.procedure
    .input(
      v.object({
        groupName: v.pipe(
          v.string(),
          v.description('The name of the group of sub-accounts'),
          v.metadata({ examples: ['My group'] }),
        ),
        subAccountIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Pass the list of sub-account Ids to be included in the group'),
            v.metadata({ examples: [[234322, 325553, 893432]] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateGroupUnlinkGroupIdSubAccounts: t.procedure
    .input(
      v.object({
        groupId: v.string(),
        subAccountIds: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('List of sub-account ids'),
          v.metadata({ examples: [[423432, 234323, 87678]] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateGroupId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          group: v.partial(
            v.object({
              createdAt: v.pipe(v.string(), v.description('Group creation date')),
              groupName: v.pipe(v.string(), v.description('Name of the group')),
              id: v.pipe(v.string(), v.description('Group id')),
            }),
          ),
          'sub-accounts': v.array(
            v.partial(
              v.object({
                companyName: v.pipe(
                  v.string(),
                  v.description('Name of the sub-account organzation'),
                ),
                createdAt: v.pipe(
                  v.string(),
                  v.description('Creation date of the sub-account organzation'),
                ),
                id: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Id of the sub-account organzation'),
                ),
              }),
            ),
          ),
          users: v.array(
            v.partial(
              v.object({
                email: v.pipe(v.string(), v.description('Email address of the user')),
                firstName: v.pipe(v.string(), v.description('First name of the user')),
                lastName: v.pipe(v.string(), v.description('Last name of the user')),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateGroupId: t.procedure
    .input(
      v.object({
        id: v.string(),
        groupName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the group of sub-accounts'),
            v.metadata({ examples: ['My group'] }),
          ),
        ),
        subAccountIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Pass the list of sub-account Ids to be included in the group'),
            v.metadata({ examples: [[234322, 325553, 893432]] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCorporateGroupId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCorporateGroups: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            groupName: v.pipe(v.string(), v.description('The name of the group of sub-accounts')),
            id: v.pipe(v.string(), v.description('Unique id of the group')),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateInvitedUsers: t.procedure
    .input(
      v.partial(
        v.object({
          type: v.string(),
          offset: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          users: v.pipe(
            v.array(
              v.object({
                email: v.pipe(
                  v.string(),
                  v.description('Email address of the user.'),
                  v.metadata({ examples: ['master-user@company.com'] }),
                ),
                feature_access: v.pipe(
                  v.partial(
                    v.object({
                      analytics: v.pipe(
                        v.array(
                          v.pipe(
                            v.string(),
                            v.metadata({
                              examples: [
                                ['download_data', 'create_alerts', 'my_looks', 'explore_create'],
                              ],
                            }),
                          ),
                        ),
                        v.description('Analytics dashboard accessibility'),
                      ),
                      api_keys: v.pipe(
                        v.array(v.pipe(v.string(), v.metadata({ examples: ['all / none'] }))),
                        v.description('Api keys accessiblity.'),
                      ),
                      apps_management: v.pipe(
                        v.array(v.pipe(v.string(), v.metadata({ examples: ['all / none'] }))),
                        v.description('Apps management accessiblity | Not available in\nENTv2'),
                      ),
                      create_sub_organizations: v.pipe(
                        v.array(v.pipe(v.string(), v.metadata({ examples: ['all / none'] }))),
                        v.description(
                          'Authorization to create sub-organization in the\nadmin account. If the user creating the\nsub-organization, belongs to a group, the user must\nchoose a group at the sub-organization creation.',
                        ),
                      ),
                      manage_sub_organizations: v.pipe(
                        v.array(v.pipe(v.string(), v.metadata({ examples: ['all / none'] }))),
                        v.description(
                          'Authorization to manage and access sub-organizations\nin the admin account.',
                        ),
                      ),
                      my_plan: v.pipe(
                        v.array(v.pipe(v.string(), v.metadata({ examples: ['all / none'] }))),
                        v.description('My plan accessiblity.'),
                      ),
                      sub_organization_groups: v.pipe(
                        v.array(
                          v.pipe(v.string(), v.metadata({ examples: [['create', 'edit_delete']] })),
                        ),
                        v.description('Group creation, modification or deletion\naccessibility'),
                      ),
                      user_management: v.pipe(
                        v.array(v.pipe(v.string(), v.metadata({ examples: ['all / none'] }))),
                        v.description('User management accessiblity.'),
                      ),
                    }),
                  ),
                  v.description(
                    'Feature accessiblity given to the user. (Required only\nif status is active)',
                  ),
                ),
                groups: v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('group id'),
                        v.metadata({ examples: ['a5c4f22c08d9ed37ef1ca342'] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('group name'),
                        v.metadata({ examples: ['My group'] }),
                      ),
                    }),
                  ),
                  v.description('Admin user groups list'),
                ),
                is_owner: v.pipe(
                  v.string(),
                  v.description('Flag for indicating is user owner of the organization.'),
                  v.metadata({ examples: [false] }),
                ),
                status: v.pipe(
                  v.string(),
                  v.description('Status of the invited user.'),
                  v.metadata({ examples: ['active'] }),
                ),
              }),
            ),
            v.description('Get invited users list'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateIp: t.procedure
    .output(
      v.array(
        v.partial(v.object({ domain: v.string(), ip: v.string(), transactional: v.boolean() })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateMasterAccount: t.procedure
    .output(
      v.partial(
        v.object({
          billingInfo: v.pipe(
            v.partial(
              v.object({
                address: v.pipe(
                  v.partial(
                    v.object({
                      countryCode: v.pipe(v.string(), v.description('Country code')),
                      locality: v.pipe(v.string(), v.description('Locality')),
                      postalCode: v.pipe(v.string(), v.description('Postal code')),
                      stateCode: v.pipe(v.string(), v.description('State code')),
                      streetAddress: v.pipe(v.string(), v.description('Street address')),
                    }),
                  ),
                  v.description('Billing address of master account'),
                ),
                companyName: v.pipe(v.string(), v.description('Company name of master account')),
                email: v.pipe(v.string(), v.description('Billing email id of master account')),
                name: v.pipe(
                  v.partial(
                    v.object({
                      familyName: v.pipe(v.string(), v.description('Last name for billing')),
                      givenName: v.pipe(v.string(), v.description('First name for billing')),
                    }),
                  ),
                  v.description('Billing name of master account holder'),
                ),
              }),
            ),
            v.description('Billing details of the master account organization'),
          ),
          companyName: v.pipe(
            v.string(),
            v.description('Company name of master account organization'),
          ),
          currencyCode: v.pipe(
            v.string(),
            v.description('Currency code of the master account organization'),
          ),
          email: v.pipe(v.string(), v.description('Email id of master account')),
          id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unique identifier of the master account organization'),
          ),
          planInfo: v.pipe(
            v.partial(
              v.object({
                currencyCode: v.pipe(v.string(), v.description('Plan currency')),
                features: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        name: v.pipe(v.string(), v.description('Name of the feature')),
                        quantity: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Quantity provided in the plan'),
                        ),
                        quantityWithOverages: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description(
                            'Quantity with overages provided in the plan (only\napplicable on ENTv2)',
                          ),
                        ),
                        remaining: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Quantity remaining in the plan'),
                        ),
                        unitValue: v.pipe(v.string(), v.description('Unit value of the feature')),
                        used: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Quantity consumed by master'),
                        ),
                        usedOverages: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description(
                            'Quantity consumed by sub-organizations over the\nadmin plan limit (only applicable on ENTv2)',
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.description('List of provided features in the plan'),
                ),
                nextBillingAt: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Timestamp of next billing date'),
                ),
                planPeriod: v.pipe(
                  v.picklist(['month', 'year']),
                  v.description('Plan period type'),
                ),
                price: v.pipe(v.number(), v.description('Plan amount')),
                subAccounts: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of sub-accounts'),
                ),
              }),
            ),
            v.description('Plan details'),
          ),
          timezone: v.pipe(
            v.string(),
            v.description('Timezone of the master account organization'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSsoToken: t.procedure
    .input(
      v.object({
        email: v.pipe(
          v.string(),
          v.description('User email of admin account'),
          v.metadata({ examples: ['vipin+ent-user@brevo.com'] }),
        ),
      }),
    )
    .output(GetSsoTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateSubAccount: t.procedure
    .input(
      v.object({ offset: v.pipe(v.number(), v.integer()), limit: v.pipe(v.number(), v.integer()) }),
    )
    .output(
      v.partial(
        v.object({
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of subaccounts'),
          ),
          subAccounts: v.array(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description('Whether the sub-account is active or not'),
              ),
              companyName: v.pipe(v.string(), v.description('Name of the sub-account company')),
              createdAt: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Timestamp when the sub-account was created'),
              ),
              groups: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.description('Group identifier')),
                      name: v.pipe(v.string(), v.description('Name of the group')),
                    }),
                  ),
                ),
                v.description('Group details'),
              ),
              id: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('id of the sub-account'),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSubAccount: t.procedure
    .input(
      v.pipe(
        v.object({
          companyName: v.pipe(v.string(), v.description('Set the name of the sub-account company')),
          email: v.pipe(v.string(), v.description('Email address for the organization')),
          groupIds: v.optional(
            v.pipe(v.array(v.string()), v.description('Set the group(s) for the sub-account')),
          ),
          language: v.optional(
            v.pipe(
              v.picklist(['en', 'fr', 'it', 'es', 'pt', 'de']),
              v.description('Set the language of the sub-account'),
            ),
          ),
          timezone: v.optional(
            v.pipe(v.string(), v.description('Set the timezone of the sub-account')),
          ),
        }),
        v.metadata({
          examples: [
            {
              companyName: 'Test Sub-account',
              email: 'test-sub@example.com',
              groupIds: ['5f8f8c3b5f56a02d4433b3a7', '5f8f8c3b5f56a02d4433b3a8'],
              language: 'fr',
              timezone: 'Europe/Paris',
            },
          ],
        }),
      ),
    )
    .output(
      v.object({
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('ID of the sub-account created'),
          v.metadata({ examples: [5] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSubAccountIpAssociate: t.procedure
    .input(
      v.object({
        ids: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Pass the list of sub-account Ids to be associated with the IP\naddress'),
          v.metadata({ examples: [[234322, 325553, 893432]] }),
        ),
        ip: v.pipe(
          v.string(),
          v.description('IP address'),
          v.metadata({ examples: ['103.11.32.88'] }),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateSubAccountIpDissociate: t.procedure
    .input(
      v.object({
        ids: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Pass the list of sub-account Ids to be dissociated from the IP\naddress'),
          v.metadata({ examples: [[234322, 325553, 893432]] }),
        ),
        ip: v.pipe(
          v.string(),
          v.description('IP address'),
          v.metadata({ examples: ['103.11.32.88'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSubAccountKey: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Id of the sub-account organization'),
          v.metadata({ examples: [3232323] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the API key'),
          v.metadata({ examples: ['My Api Key'] }),
        ),
      }),
    )
    .output(
      v.object({
        key: v.pipe(
          v.string(),
          v.description('API key'),
          v.metadata({ examples: ['xkeysib-21881axxxxxcc92e04-mIrexxxx7z'] }),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the API operation.'),
          v.metadata({ examples: ['success'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSubAccountSsoToken: t.procedure
    .input(
      v.object({
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('User email of sub-account organization'),
            v.metadata({ examples: ['vipin+subaccount@brevo.com'] }),
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Id of the sub-account organization'),
          v.metadata({ examples: [3232323] }),
        ),
        target: v.optional(
          v.pipe(
            v.picklist([
              'automation',
              'email_campaign',
              'contacts',
              'landing_pages',
              'email_transactional',
              'senders',
              'sms_campaign',
              'sms_transactional',
            ]),
            v.description(
              '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
            ),
            v.metadata({ examples: ['contacts'] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
            ),
            v.metadata({ examples: ['https://app.brevo.com/senders/domain/list'] }),
          ),
        ),
      }),
    )
    .output(GetSsoTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateSubAccountId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          companyName: v.pipe(v.string(), v.description('Sub-account company name')),
          email: v.pipe(v.string(), v.description('Email id of the sub-account organization')),
          groups: v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('Group id')),
                  name: v.pipe(v.string(), v.description('Name of the group')),
                }),
              ),
            ),
            v.description('List of groups associated with the sub-account'),
          ),
          name: v.pipe(v.string(), v.description('Name of the sub-account user')),
          planInfo: v.pipe(
            v.partial(
              v.object({
                credits: v.pipe(
                  v.partial(
                    v.object({
                      emails: v.pipe(
                        v.partial(
                          v.object({
                            quantity: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Quantity of email messaging limits provided'),
                            ),
                            remaining: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Available email messaging limits for use'),
                            ),
                          }),
                        ),
                        v.description('Email credits remaining on the sub-account'),
                      ),
                      externalFeeds: v.pipe(
                        v.partial(
                          v.object({
                            quantity: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Quantity of externalFeeds messaging limits\nprovided'),
                            ),
                            remaining: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Available externalFeeds messaging limits for use'),
                            ),
                          }),
                        ),
                        v.description('externalFeeds credits remaining on the sub-account'),
                      ),
                      sms: v.pipe(
                        v.partial(
                          v.object({
                            quantity: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Quantity of SMS messaging limits provided'),
                            ),
                            remaining: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Available SMS messaging limits for use'),
                            ),
                          }),
                        ),
                        v.description('SMS credits remaining on the sub-account'),
                      ),
                      whatsapp: v.pipe(
                        v.partial(
                          v.object({
                            quantity: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Quantity of whatsapp messaging limits provided'),
                            ),
                            remaining: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Available whatsapp messaging limits for use'),
                            ),
                          }),
                        ),
                        v.description('Whatsapp credits remaining on the sub-account'),
                      ),
                      wpSubscribers: v.pipe(
                        v.partial(
                          v.object({
                            quantity: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Quantity of Push sending limits provided'),
                            ),
                            remaining: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Available Push sending limits for use'),
                            ),
                          }),
                        ),
                        v.description('Push credits remaining on the sub-account'),
                      ),
                    }),
                  ),
                  v.description('Credits quota and remaining credits on the sub-account'),
                ),
                features: v.pipe(
                  v.partial(
                    v.object({
                      inbox: v.pipe(
                        v.partial(
                          v.object({
                            quantity: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Quantity of inbox provided'),
                            ),
                            remaining: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Available inboxes for use'),
                            ),
                          }),
                        ),
                        v.description('Inbox details / Not applicable on ENTv2'),
                      ),
                      landingPage: v.pipe(
                        v.partial(
                          v.object({
                            quantity: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Quantity of landing pages provided'),
                            ),
                            remaining: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Available landing pages for use'),
                            ),
                          }),
                        ),
                        v.description('Landing page details / Not applicable on ENTv2'),
                      ),
                      salesUsers: v.pipe(
                        v.partial(
                          v.object({
                            quantity: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Quantity of sales users provided'),
                            ),
                            remaining: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Available sales users for use'),
                            ),
                          }),
                        ),
                        v.description(
                          'Sales and service users to use phone, sales and\nconversations',
                        ),
                      ),
                      users: v.pipe(
                        v.partial(
                          v.object({
                            quantity: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Quantity of marketing users provided'),
                            ),
                            remaining: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('Available marketing users for use'),
                            ),
                          }),
                        ),
                        v.description('Marketing users to manage the marketing channels'),
                      ),
                    }),
                  ),
                  v.description('Features available on the sub-account'),
                ),
                planType: v.pipe(v.string(), v.description('type of the plan')),
              }),
            ),
            v.description('Sub-account plan details'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCorporateSubAccountId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateSubAccountIdApplicationsToggle: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        analytics: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
            ),
          ),
        ),
        automation: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set this field to enable or disable Automation on the\nsub-account'),
          ),
        ),
        conversations: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set this field to enable or disable Conversations on the\nsub-account'),
          ),
        ),
        crm: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set this field to enable or disable Sales CRM on the sub-account'),
          ),
        ),
        'email-campaigns': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this field to enable or disable Email Campaigns on the\nsub-account',
            ),
          ),
        ),
        'facebook-ads': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set this field to enable or disable Facebook ads on the\nsub-account'),
          ),
        ),
        inbox: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
            ),
          ),
        ),
        'landing-pages': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set this field to enable or disable Landing pages on the\nsub-account'),
          ),
        ),
        meetings: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set this field to enable or disable Meetings on the sub-account'),
          ),
        ),
        'sms-campaigns': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set this field to enable or disable SMS Marketing on the\nsub-account'),
          ),
        ),
        'transactional-emails': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this field to enable or disable Transactional Email on the\nsub-account',
            ),
          ),
        ),
        'transactional-sms': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this field to enable or disable Transactional SMS on the\nsub-account',
            ),
          ),
        ),
        'web-push': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set this field to enable or disable Web Push on the sub-account'),
          ),
        ),
        whatsapp: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateSubAccountIdPlan: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        credits: v.optional(
          v.pipe(
            v.partial(
              v.object({
                email: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                  ),
                ),
                externalFeeds: v.pipe(
                  v.number(),
                  v.description(
                    'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                  ),
                ),
                sms: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                  ),
                ),
                whatsapp: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                  ),
                ),
                wpSubscribers: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                  ),
                ),
              }),
            ),
            v.description('Credit details to update'),
          ),
        ),
        features: v.optional(
          v.pipe(
            v.partial(
              v.object({
                inbox: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Number of inboxes / Not required on ENTv2'),
                ),
                landingPage: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Number of landing pages'),
                ),
                salesUsers: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Number of sales and service users | only available in ENT-V2'),
                ),
                users: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Number of multi-users'),
                ),
              }),
            ),
            v.description('Features details to update'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateSubAccountsPlan: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            credits: v.pipe(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                    ),
                  ),
                  externalFeeds: v.pipe(
                    v.number(),
                    v.description(
                      'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                    ),
                  ),
                  sms: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description(
                      'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                    ),
                  ),
                  whatsapp: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description(
                      'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                    ),
                  ),
                  wpSubscribers: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                    ),
                  ),
                }),
              ),
              v.description('Credit details to update'),
            ),
            features: v.pipe(
              v.partial(
                v.object({
                  landingPage: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of landing pages'),
                  ),
                  salesUsers: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of sales and service users | only available in ENT-V2'),
                  ),
                  users: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of multi-users'),
                  ),
                }),
              ),
              v.description('Features details to update'),
            ),
            subAccountIds: v.pipe(
              v.array(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
              v.description('List of sub-account ids'),
            ),
          }),
        ),
        v.description('Details of the plan to be changed'),
        v.metadata({
          examples: [
            {
              credits: {
                email: 5000,
                externalFeeds: 1,
                sms: 2000,
                whatsapp: 100,
                wpSubscribers: -1,
              },
              features: { landingPage: 20, salesUsers: 6, users: 15 },
              subAccountIds: [4534345, 987893, 876785],
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateUserInvitationSend: t.procedure
    .input(
      v.object({
        all_features_access: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description('All access to the features'),
          v.metadata({ examples: [true] }),
        ),
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address for the organization'),
          v.metadata({ examples: ['inviteuser@example.com'] }),
        ),
        groupIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.description('Group Id'))),
            v.description('Ids of Group'),
            v.metadata({
              examples: [['2baxxxxxxxxxxxxxxxxxxxxxcaa', '65axxxxxxxxxxxxxxxxxxxxxc5a']],
            }),
          ),
        ),
        privileges: v.array(
          v.pipe(
            v.partial(
              v.object({
                feature: v.pipe(
                  v.picklist([
                    'my_plan',
                    'api',
                    'user_management',
                    'app_management',
                    'sub_organization_groups',
                    'create_sub_organizations',
                    'manage_sub_organizations',
                    'analytics',
                    'security',
                  ]),
                  v.description('Feature name'),
                  v.metadata({ examples: ['user_management'] }),
                ),
                permissions: v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
                        'all',
                        'none',
                        'create',
                        'edit_delete',
                        'download_data',
                        'create_alerts',
                      ]),
                      v.metadata({
                        examples: [
                          "'all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'",
                        ],
                      }),
                    ),
                  ),
                  v.description('Permissions for a given feature'),
                ),
              }),
            ),
            v.description('Privileges given to the user'),
            v.metadata({
              examples: [
                [
                  { feature: 'my_plan', permissions: ['all'] },
                  { feature: 'api', permissions: ['none'] },
                  { feature: 'user_management', permissions: ['all'] },
                  { feature: 'app_management', permissions: ['all'] },
                  { feature: 'sub_organization_groups', permissions: ['create', 'edit_delete'] },
                  { feature: 'create_sub_organizations', permissions: ['all'] },
                  { feature: 'manage_sub_organizations', permissions: ['all'] },
                  {
                    feature: 'analytics',
                    permissions: ['download_data', 'create_alerts', 'my_looks', 'explore_create'],
                  },
                  { feature: 'security', permissions: ['all'] },
                ],
              ],
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateUserInvitationActionEmail: t.procedure
    .input(v.object({ action: v.picklist(['resend', 'cancel']), email: v.string() }))
    .output(
      v.partial(v.object({ message: v.pipe(v.string(), v.description('Action success message')) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCorporateUserRevokeEmail: t.procedure
    .input(v.object({ email: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateUserEmailPermissions: t.procedure
    .input(v.object({ email: v.string() }))
    .output(
      v.pipe(
        v.object({
          email: v.pipe(
            v.string(),
            v.description('Email address of the user.'),
            v.metadata({ examples: ['invitedUser@company.com'] }),
          ),
          feature_access: v.pipe(
            v.partial(
              v.object({
                analytics: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Permission details'),
                      v.metadata({
                        examples: [
                          ['create_alerts', 'download_data', 'my_looks', 'explore_create'],
                        ],
                      }),
                    ),
                  ),
                  v.description('Permission on analytics'),
                ),
                api_keys: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Permission details'),
                      v.metadata({ examples: ['all'] }),
                    ),
                  ),
                  v.description('Permission on api keys'),
                ),
                apps_management: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Permission details'),
                      v.metadata({ examples: ['all'] }),
                    ),
                  ),
                  v.description('Permission on apps management'),
                ),
                create_sub_organizations: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Permission details'),
                      v.metadata({ examples: ['all'] }),
                    ),
                  ),
                  v.description('Permission on create sub-accounts'),
                ),
                manage_sub_organizations: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Permission details'),
                      v.metadata({ examples: ['all'] }),
                    ),
                  ),
                  v.description('Permission on manage sub-accounts'),
                ),
                my_plan: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Permission details'),
                      v.metadata({ examples: ['all'] }),
                    ),
                  ),
                  v.description('Permission on my plan'),
                ),
                sub_organization_groups: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Permission details'),
                      v.metadata({ examples: [['create', 'edit_delete']] }),
                    ),
                  ),
                  v.description('Permission on groups'),
                ),
                user_management: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Permission details'),
                      v.metadata({ examples: ['none'] }),
                    ),
                  ),
                  v.description('Permission on user management'),
                ),
              }),
            ),
            v.description('Granular feature permissions given to the user.'),
          ),
          groups: v.array(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('group identifier'),
                    v.metadata({ examples: ['6cbcxxxxxxxxxxxxxxxx457a'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Group name'),
                    v.metadata({ examples: ['Staff'] }),
                  ),
                }),
              ),
              v.description('Groups details'),
            ),
          ),
          status: v.pipe(
            v.string(),
            v.description('Status of the invited user.'),
            v.metadata({ examples: ['active / pending'] }),
          ),
        }),
        v.description('Check admin user permissions'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateUserEmailPermissions: t.procedure
    .input(
      v.object({
        email: v.string(),
        all_features_access: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description('All access to the features'),
          v.metadata({ examples: [true] }),
        ),
        privileges: v.array(
          v.pipe(
            v.partial(
              v.object({
                feature: v.pipe(
                  v.picklist([
                    'user_management',
                    'api',
                    'my_plan',
                    'apps_management',
                    'analytics',
                    'sub_organization_groups',
                    'create_sub_organizations',
                    'manage_sub_organizations',
                    'security',
                  ]),
                  v.description('feature name'),
                  v.metadata({ examples: ['user_management'] }),
                ),
                permissions: v.pipe(
                  v.array(
                    v.picklist([
                      'all',
                      'none',
                      'create',
                      'edit_delete',
                      'create_alerts',
                      'download_data',
                      'my_looks',
                      'explore_create',
                    ]),
                  ),
                  v.description('Permission for the feature'),
                  v.metadata({ examples: [['all']] }),
                ),
              }),
            ),
            v.description('Permission on features'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
