import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { GetSsoTokenSchema } from '../components'

const t = initTRPC.create()

export const corporateRouter = t.router({
  postCorporateGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupName: Schema.String.annotate({
            description: 'The name of the group of sub-accounts',
            jsonSchemaExamples: ['My group'],
          }),
          subAccountIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description: 'Pass the list of sub-account Ids to be included in the group',
              jsonSchemaExamples: [[234322, 325553, 893432]],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateGroupUnlinkGroupIdSubAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          subAccountIds: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ).annotate({
            description: 'List of sub-account ids',
            jsonSchemaExamples: [[423432, 234323, 87678]],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(
            Schema.Struct({
              createdAt: Schema.optionalKey(
                Schema.String.annotate({ description: 'Group creation date' }),
              ),
              groupName: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the group' }),
              ),
              id: Schema.optionalKey(Schema.String.annotate({ description: 'Group id' })),
            }),
          ),
          'sub-accounts': Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                companyName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the sub-account organzation' }),
                ),
                createdAt: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Creation date of the sub-account organzation',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ description: 'Id of the sub-account organzation' }),
                ),
              }),
            ),
          ),
          users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Email address of the user' }),
                ),
                firstName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'First name of the user' }),
                ),
                lastName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Last name of the user' }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          groupName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the group of sub-accounts',
              jsonSchemaExamples: ['My group'],
            }),
          ),
          subAccountIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description: 'Pass the list of sub-account Ids to be included in the group',
              jsonSchemaExamples: [[234322, 325553, 893432]],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCorporateGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateGroups: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            groupName: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of the group of sub-accounts' }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Unique id of the group' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateInvitedUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.annotate({
                  description: 'Email address of the user.',
                  jsonSchemaExamples: ['master-user@company.com'],
                }),
                feature_access: Schema.Struct({
                  analytics: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          ['download_data', 'create_alerts', 'my_looks', 'explore_create'],
                        ],
                      }),
                    ).annotate({ description: 'Analytics dashboard accessibility' }),
                  ),
                  api_keys: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({ jsonSchemaExamples: ['all / none'] }),
                    ).annotate({ description: 'Api keys accessiblity.' }),
                  ),
                  apps_management: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({ jsonSchemaExamples: ['all / none'] }),
                    ).annotate({
                      description: 'Apps management accessiblity | Not available in\nENTv2',
                    }),
                  ),
                  create_sub_organizations: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({ jsonSchemaExamples: ['all / none'] }),
                    ).annotate({
                      description:
                        'Authorization to create sub-organization in the\nadmin account. If the user creating the\nsub-organization, belongs to a group, the user must\nchoose a group at the sub-organization creation.',
                    }),
                  ),
                  manage_sub_organizations: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({ jsonSchemaExamples: ['all / none'] }),
                    ).annotate({
                      description:
                        'Authorization to manage and access sub-organizations\nin the admin account.',
                    }),
                  ),
                  my_plan: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({ jsonSchemaExamples: ['all / none'] }),
                    ).annotate({ description: 'My plan accessiblity.' }),
                  ),
                  sub_organization_groups: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({ jsonSchemaExamples: [['create', 'edit_delete']] }),
                    ).annotate({
                      description: 'Group creation, modification or deletion\naccessibility',
                    }),
                  ),
                  user_management: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({ jsonSchemaExamples: ['all / none'] }),
                    ).annotate({ description: 'User management accessiblity.' }),
                  ),
                }).annotate({
                  description:
                    'Feature accessiblity given to the user. (Required only\nif status is active)',
                }),
                groups: Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'group id',
                      jsonSchemaExamples: ['a5c4f22c08d9ed37ef1ca342'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'group name',
                      jsonSchemaExamples: ['My group'],
                    }),
                  ),
                }).annotate({ description: 'Admin user groups list' }),
                is_owner: Schema.String.annotate({
                  description: 'Flag for indicating is user owner of the organization.',
                  jsonSchemaExamples: [false],
                }),
                status: Schema.String.annotate({
                  description: 'Status of the invited user.',
                  jsonSchemaExamples: ['active'],
                }),
              }),
            ).annotate({ description: 'Get invited users list' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateIp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            domain: Schema.optionalKey(Schema.String),
            ip: Schema.optionalKey(Schema.String),
            transactional: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateMasterAccount: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingInfo: Schema.optionalKey(
            Schema.Struct({
              address: Schema.optionalKey(
                Schema.Struct({
                  countryCode: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Country code' }),
                  ),
                  locality: Schema.optionalKey(Schema.String.annotate({ description: 'Locality' })),
                  postalCode: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Postal code' }),
                  ),
                  stateCode: Schema.optionalKey(
                    Schema.String.annotate({ description: 'State code' }),
                  ),
                  streetAddress: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Street address' }),
                  ),
                }).annotate({ description: 'Billing address of master account' }),
              ),
              companyName: Schema.optionalKey(
                Schema.String.annotate({ description: 'Company name of master account' }),
              ),
              email: Schema.optionalKey(
                Schema.String.annotate({ description: 'Billing email id of master account' }),
              ),
              name: Schema.optionalKey(
                Schema.Struct({
                  familyName: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Last name for billing' }),
                  ),
                  givenName: Schema.optionalKey(
                    Schema.String.annotate({ description: 'First name for billing' }),
                  ),
                }).annotate({ description: 'Billing name of master account holder' }),
              ),
            }).annotate({ description: 'Billing details of the master account organization' }),
          ),
          companyName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Company name of master account organization' }),
          ),
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Currency code of the master account organization',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'Email id of master account' }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Unique identifier of the master account organization' }),
          ),
          planInfo: Schema.optionalKey(
            Schema.Struct({
              currencyCode: Schema.optionalKey(
                Schema.String.annotate({ description: 'Plan currency' }),
              ),
              features: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the feature' }),
                    ),
                    quantity: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Quantity provided in the plan' }),
                    ),
                    quantityWithOverages: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description:
                            'Quantity with overages provided in the plan (only\napplicable on ENTv2)',
                        }),
                    ),
                    remaining: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Quantity remaining in the plan' }),
                    ),
                    unitValue: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Unit value of the feature' }),
                    ),
                    used: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Quantity consumed by master' }),
                    ),
                    usedOverages: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description:
                            'Quantity consumed by sub-organizations over the\nadmin plan limit (only applicable on ENTv2)',
                        }),
                    ),
                  }),
                ).annotate({ description: 'List of provided features in the plan' }),
              ),
              nextBillingAt: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Timestamp of next billing date' }),
              ),
              planPeriod: Schema.optionalKey(
                Schema.Literals(['month', 'year']).annotate({ description: 'Plan period type' }),
              ),
              price: Schema.optionalKey(Schema.Number.annotate({ description: 'Plan amount' })),
              subAccounts: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of sub-accounts',
                }),
              ),
            }).annotate({ description: 'Plan details' }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({ description: 'Timezone of the master account organization' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSsoToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({
            description: 'User email of admin account',
            jsonSchemaExamples: ['vipin+ent-user@brevo.com'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSsoTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateSubAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of subaccounts',
            }),
          ),
          subAccounts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                active: Schema.Boolean.annotate({
                  description: 'Whether the sub-account is active or not',
                }),
                companyName: Schema.String.annotate({
                  description: 'Name of the sub-account company',
                }),
                createdAt: Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Timestamp when the sub-account was created' }),
                groups: Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Group identifier' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the group' }),
                    ),
                  }),
                ).annotate({ description: 'Group details' }),
                id: Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'id of the sub-account' }),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSubAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyName: Schema.String.annotate({
            description: 'Set the name of the sub-account company',
          }),
          email: Schema.String.annotate({ description: 'Email address for the organization' }),
          groupIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Set the group(s) for the sub-account',
            }),
          ),
          language: Schema.optionalKey(
            Schema.Literals(['en', 'fr', 'it', 'es', 'pt', 'de']).annotate({
              description: 'Set the language of the sub-account',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({ description: 'Set the timezone of the sub-account' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'ID of the sub-account created', jsonSchemaExamples: [5] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSubAccountIpAssociate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ).annotate({
            description: 'Pass the list of sub-account Ids to be associated with the IP\naddress',
            jsonSchemaExamples: [[234322, 325553, 893432]],
          }),
          ip: Schema.String.annotate({
            description: 'IP address',
            jsonSchemaExamples: ['103.11.32.88'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateSubAccountIpDissociate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ).annotate({
            description: 'Pass the list of sub-account Ids to be dissociated from the IP\naddress',
            jsonSchemaExamples: [[234322, 325553, 893432]],
          }),
          ip: Schema.String.annotate({
            description: 'IP address',
            jsonSchemaExamples: ['103.11.32.88'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSubAccountKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Id of the sub-account organization',
              jsonSchemaExamples: [3232323],
            }),
          name: Schema.String.annotate({
            description: 'Name of the API key',
            jsonSchemaExamples: ['My Api Key'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String.annotate({
            description: 'API key',
            jsonSchemaExamples: ['xkeysib-21881axxxxxcc92e04-mIrexxxx7z'],
          }),
          status: Schema.String.annotate({
            description: 'Status of the API operation.',
            jsonSchemaExamples: ['success'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSubAccountSsoToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User email of sub-account organization',
              jsonSchemaExamples: ['vipin+subaccount@brevo.com'],
            }),
          ),
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Id of the sub-account organization',
              jsonSchemaExamples: [3232323],
            }),
          target: Schema.optionalKey(
            Schema.Literals([
              'automation',
              'email_campaign',
              'contacts',
              'landing_pages',
              'email_transactional',
              'senders',
              'sms_campaign',
              'sms_transactional',
            ]).annotate({
              description:
                '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
              jsonSchemaExamples: ['contacts'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
              jsonSchemaExamples: ['https://app.brevo.com/senders/domain/list'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSsoTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateSubAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Sub-account company name' }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'Email id of the sub-account organization' }),
          ),
          groups: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Group id' })),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the group' }),
                ),
              }),
            ).annotate({ description: 'List of groups associated with the sub-account' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the sub-account user' }),
          ),
          planInfo: Schema.optionalKey(
            Schema.Struct({
              credits: Schema.optionalKey(
                Schema.Struct({
                  emails: Schema.optionalKey(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Quantity of email messaging limits provided' }),
                      ),
                      remaining: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Available email messaging limits for use' }),
                      ),
                    }).annotate({ description: 'Email credits remaining on the sub-account' }),
                  ),
                  externalFeeds: Schema.optionalKey(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description: 'Quantity of externalFeeds messaging limits\nprovided',
                          }),
                      ),
                      remaining: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description: 'Available externalFeeds messaging limits for use',
                          }),
                      ),
                    }).annotate({
                      description: 'externalFeeds credits remaining on the sub-account',
                    }),
                  ),
                  sms: Schema.optionalKey(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Quantity of SMS messaging limits provided' }),
                      ),
                      remaining: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Available SMS messaging limits for use' }),
                      ),
                    }).annotate({ description: 'SMS credits remaining on the sub-account' }),
                  ),
                  whatsapp: Schema.optionalKey(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description: 'Quantity of whatsapp messaging limits provided',
                          }),
                      ),
                      remaining: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Available whatsapp messaging limits for use' }),
                      ),
                    }).annotate({ description: 'Whatsapp credits remaining on the sub-account' }),
                  ),
                  wpSubscribers: Schema.optionalKey(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Quantity of Push sending limits provided' }),
                      ),
                      remaining: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Available Push sending limits for use' }),
                      ),
                    }).annotate({ description: 'Push credits remaining on the sub-account' }),
                  ),
                }).annotate({
                  description: 'Credits quota and remaining credits on the sub-account',
                }),
              ),
              features: Schema.optionalKey(
                Schema.Struct({
                  inbox: Schema.optionalKey(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Quantity of inbox provided' }),
                      ),
                      remaining: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Available inboxes for use' }),
                      ),
                    }).annotate({ description: 'Inbox details / Not applicable on ENTv2' }),
                  ),
                  landingPage: Schema.optionalKey(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Quantity of landing pages provided' }),
                      ),
                      remaining: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Available landing pages for use' }),
                      ),
                    }).annotate({ description: 'Landing page details / Not applicable on ENTv2' }),
                  ),
                  salesUsers: Schema.optionalKey(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Quantity of sales users provided' }),
                      ),
                      remaining: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Available sales users for use' }),
                      ),
                    }).annotate({
                      description: 'Sales and service users to use phone, sales and\nconversations',
                    }),
                  ),
                  users: Schema.optionalKey(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Quantity of marketing users provided' }),
                      ),
                      remaining: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({ description: 'Available marketing users for use' }),
                      ),
                    }).annotate({
                      description: 'Marketing users to manage the marketing channels',
                    }),
                  ),
                }).annotate({ description: 'Features available on the sub-account' }),
              ),
              planType: Schema.optionalKey(
                Schema.String.annotate({ description: 'type of the plan' }),
              ),
            }).annotate({ description: 'Sub-account plan details' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCorporateSubAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateSubAccountIdApplicationsToggle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          analytics: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
            }),
          ),
          automation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable Automation on the\nsub-account',
            }),
          ),
          conversations: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable Conversations on the\nsub-account',
            }),
          ),
          crm: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable Sales CRM on the sub-account',
            }),
          ),
          'email-campaigns': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this field to enable or disable Email Campaigns on the\nsub-account',
            }),
          ),
          'facebook-ads': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable Facebook ads on the\nsub-account',
            }),
          ),
          inbox: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
            }),
          ),
          'landing-pages': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable Landing pages on the\nsub-account',
            }),
          ),
          meetings: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable Meetings on the sub-account',
            }),
          ),
          'sms-campaigns': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable SMS Marketing on the\nsub-account',
            }),
          ),
          'transactional-emails': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this field to enable or disable Transactional Email on the\nsub-account',
            }),
          ),
          'transactional-sms': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this field to enable or disable Transactional SMS on the\nsub-account',
            }),
          ),
          'web-push': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this field to enable or disable Web Push on the sub-account',
            }),
          ),
          whatsapp: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateSubAccountIdPlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          credits: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                  }),
              ),
              externalFeeds: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                }),
              ),
              sms: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                }),
              ),
              whatsapp: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                }),
              ),
              wpSubscribers: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                  }),
              ),
            }).annotate({ description: 'Credit details to update' }),
          ),
          features: Schema.optionalKey(
            Schema.Struct({
              inbox: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Number of inboxes / Not required on ENTv2' }),
              ),
              landingPage: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Number of landing pages' }),
              ),
              salesUsers: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Number of sales and service users | only available in ENT-V2',
                  }),
              ),
              users: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Number of multi-users' }),
              ),
            }).annotate({ description: 'Features details to update' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateSubAccountsPlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credits: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                  }),
              ),
              externalFeeds: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                }),
              ),
              sms: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                }),
              ),
              whatsapp: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                }),
              ),
              wpSubscribers: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                  }),
              ),
            }).annotate({ description: 'Credit details to update' }),
          ),
          features: Schema.optionalKey(
            Schema.Struct({
              landingPage: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Number of landing pages' }),
              ),
              salesUsers: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Number of sales and service users | only available in ENT-V2',
                  }),
              ),
              users: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Number of multi-users' }),
              ),
            }).annotate({ description: 'Features details to update' }),
          ),
          subAccountIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({ description: 'List of sub-account ids' }),
          ),
        }).annotate({
          description: 'Details of the plan to be changed',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all_features_access: Schema.Literals([true, false]).annotate({
            description: 'All access to the features',
            jsonSchemaExamples: [true],
          }),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description: 'Email address for the organization',
            jsonSchemaExamples: ['inviteuser@example.com'],
          }),
          groupIds: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ description: 'Group Id' })).annotate({
              description: 'Ids of Group',
              jsonSchemaExamples: [['2baxxxxxxxxxxxxxxxxxxxxxcaa', '65axxxxxxxxxxxxxxxxxxxxxc5a']],
            }),
          ),
          privileges: Schema.Array(
            Schema.Struct({
              feature: Schema.optionalKey(
                Schema.Literals([
                  'my_plan',
                  'api',
                  'user_management',
                  'app_management',
                  'sub_organization_groups',
                  'create_sub_organizations',
                  'manage_sub_organizations',
                  'analytics',
                  'security',
                ]).annotate({
                  description: 'Feature name',
                  jsonSchemaExamples: ['user_management'],
                }),
              ),
              permissions: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'all',
                    'none',
                    'create',
                    'edit_delete',
                    'download_data',
                    'create_alerts',
                  ]).annotate({
                    jsonSchemaExamples: [
                      "'all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'",
                    ],
                  }),
                ).annotate({ description: 'Permissions for a given feature' }),
              ),
            }).annotate({
              description: 'Privileges given to the user',
              jsonSchemaExamples: [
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateUserInvitationActionEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ action: Schema.Literals(['resend', 'cancel']), email: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'Action success message' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCorporateUserRevokeEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateUserEmailPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({
            description: 'Email address of the user.',
            jsonSchemaExamples: ['invitedUser@company.com'],
          }),
          feature_access: Schema.Struct({
            analytics: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'Permission details',
                  jsonSchemaExamples: [
                    ['create_alerts', 'download_data', 'my_looks', 'explore_create'],
                  ],
                }),
              ).annotate({ description: 'Permission on analytics' }),
            ),
            api_keys: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'Permission details',
                  jsonSchemaExamples: ['all'],
                }),
              ).annotate({ description: 'Permission on api keys' }),
            ),
            apps_management: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'Permission details',
                  jsonSchemaExamples: ['all'],
                }),
              ).annotate({ description: 'Permission on apps management' }),
            ),
            create_sub_organizations: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'Permission details',
                  jsonSchemaExamples: ['all'],
                }),
              ).annotate({ description: 'Permission on create sub-accounts' }),
            ),
            manage_sub_organizations: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'Permission details',
                  jsonSchemaExamples: ['all'],
                }),
              ).annotate({ description: 'Permission on manage sub-accounts' }),
            ),
            my_plan: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'Permission details',
                  jsonSchemaExamples: ['all'],
                }),
              ).annotate({ description: 'Permission on my plan' }),
            ),
            sub_organization_groups: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'Permission details',
                  jsonSchemaExamples: [['create', 'edit_delete']],
                }),
              ).annotate({ description: 'Permission on groups' }),
            ),
            user_management: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'Permission details',
                  jsonSchemaExamples: ['none'],
                }),
              ).annotate({ description: 'Permission on user management' }),
            ),
          }).annotate({ description: 'Granular feature permissions given to the user.' }),
          groups: Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'group identifier',
                  jsonSchemaExamples: ['6cbcxxxxxxxxxxxxxxxx457a'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Group name',
                  jsonSchemaExamples: ['Staff'],
                }),
              ),
            }).annotate({ description: 'Groups details' }),
          ),
          status: Schema.String.annotate({
            description: 'Status of the invited user.',
            jsonSchemaExamples: ['active / pending'],
          }),
        }).annotate({ description: 'Check admin user permissions' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateUserEmailPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          all_features_access: Schema.Literals([true, false]).annotate({
            description: 'All access to the features',
            jsonSchemaExamples: [true],
          }),
          privileges: Schema.Array(
            Schema.Struct({
              feature: Schema.optionalKey(
                Schema.Literals([
                  'user_management',
                  'api',
                  'my_plan',
                  'apps_management',
                  'analytics',
                  'sub_organization_groups',
                  'create_sub_organizations',
                  'manage_sub_organizations',
                  'security',
                ]).annotate({
                  description: 'feature name',
                  jsonSchemaExamples: ['user_management'],
                }),
              ),
              permissions: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'all',
                    'none',
                    'create',
                    'edit_delete',
                    'create_alerts',
                    'download_data',
                    'my_looks',
                    'explore_create',
                  ]),
                ).annotate({
                  description: 'Permission for the feature',
                  jsonSchemaExamples: [['all']],
                }),
              ),
            }).annotate({ description: 'Permission on features' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
