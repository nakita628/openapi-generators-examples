import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AccountSchema,
  AccountsSchema,
  AdClientSchema,
  AdClientsSchema,
  AdCodeSchema,
  AdStyleSchema,
  AdUnitSchema,
  AdUnitsSchema,
  ReportSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          filterAdClientId: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdClientsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          adClientId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          adClientId: Schema.String,
          includeInactive: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdUnitsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          adClientId: Schema.String,
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identity code of this ad unit, not necessarily unique across ad clients.',
            }),
          ),
          contentAdsSettings: Schema.optionalKey(
            Schema.Struct({
              backupOption: Schema.optionalKey(
                Schema.Struct({
                  color: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                    }),
                  ),
                  url: Schema.optionalKey(
                    Schema.String.annotate({ description: 'URL to use when type is set to URL.' }),
                  ),
                }).annotate({
                  description:
                    'The backup option to be used in instances where no ad is available.',
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
                }),
              ),
            }).annotate({
              description:
                'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
            }),
          ),
          customStyle: Schema.optionalKey(
            AdStyleSchema.annotate({
              description: 'Custom style information specific to this ad unit.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('adsensehost#adUnit')),
          ).annotate({ description: 'Kind of resource this is, in this case adsensehost#adUnit.' }),
          mobileContentAdsSettings: Schema.optionalKey(
            Schema.Struct({
              markupLanguage: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The markup language to use for this ad unit.',
                }),
              ),
              scriptingLanguage: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The scripting language to use for this ad unit.',
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.annotate({ description: 'Size of this ad unit.' }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ description: 'Type of this ad unit.' }),
              ),
            }).annotate({
              description: 'Settings specific to WAP mobile content ads (AFMC - deprecated).',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of this ad unit.' }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdUnitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          adClientId: Schema.String,
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identity code of this ad unit, not necessarily unique across ad clients.',
            }),
          ),
          contentAdsSettings: Schema.optionalKey(
            Schema.Struct({
              backupOption: Schema.optionalKey(
                Schema.Struct({
                  color: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                    }),
                  ),
                  url: Schema.optionalKey(
                    Schema.String.annotate({ description: 'URL to use when type is set to URL.' }),
                  ),
                }).annotate({
                  description:
                    'The backup option to be used in instances where no ad is available.',
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
                }),
              ),
            }).annotate({
              description:
                'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
            }),
          ),
          customStyle: Schema.optionalKey(
            AdStyleSchema.annotate({
              description: 'Custom style information specific to this ad unit.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('adsensehost#adUnit')),
          ).annotate({ description: 'Kind of resource this is, in this case adsensehost#adUnit.' }),
          mobileContentAdsSettings: Schema.optionalKey(
            Schema.Struct({
              markupLanguage: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The markup language to use for this ad unit.',
                }),
              ),
              scriptingLanguage: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The scripting language to use for this ad unit.',
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.annotate({ description: 'Size of this ad unit.' }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ description: 'Type of this ad unit.' }),
              ),
            }).annotate({
              description: 'Settings specific to WAP mobile content ads (AFMC - deprecated).',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of this ad unit.' }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdUnitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          adClientId: Schema.String,
          adUnitId: Schema.String,
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identity code of this ad unit, not necessarily unique across ad clients.',
            }),
          ),
          contentAdsSettings: Schema.optionalKey(
            Schema.Struct({
              backupOption: Schema.optionalKey(
                Schema.Struct({
                  color: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                    }),
                  ),
                  url: Schema.optionalKey(
                    Schema.String.annotate({ description: 'URL to use when type is set to URL.' }),
                  ),
                }).annotate({
                  description:
                    'The backup option to be used in instances where no ad is available.',
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
                }),
              ),
            }).annotate({
              description:
                'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
            }),
          ),
          customStyle: Schema.optionalKey(
            AdStyleSchema.annotate({
              description: 'Custom style information specific to this ad unit.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('adsensehost#adUnit')),
          ).annotate({ description: 'Kind of resource this is, in this case adsensehost#adUnit.' }),
          mobileContentAdsSettings: Schema.optionalKey(
            Schema.Struct({
              markupLanguage: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The markup language to use for this ad unit.',
                }),
              ),
              scriptingLanguage: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The scripting language to use for this ad unit.',
                }),
              ),
              size: Schema.optionalKey(
                Schema.String.annotate({ description: 'Size of this ad unit.' }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ description: 'Type of this ad unit.' }),
              ),
            }).annotate({
              description: 'Settings specific to WAP mobile content ads (AFMC - deprecated).',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of this ad unit.' }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdUnitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          adClientId: Schema.String,
          adUnitId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdUnitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          adClientId: Schema.String,
          adUnitId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdUnitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          adClientId: Schema.String,
          adUnitId: Schema.String,
          hostCustomChannelId: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdCodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          startDate: Schema.String,
          endDate: Schema.String,
          dimension: Schema.optionalKey(Schema.Array(Schema.String)),
          filter: Schema.optionalKey(Schema.Array(Schema.String)),
          locale: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(50000),
            ),
          ),
          metric: Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          startIndex: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5000),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
