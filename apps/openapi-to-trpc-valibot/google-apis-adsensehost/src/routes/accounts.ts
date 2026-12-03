import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        filterAdClientId: v.array(v.string()),
      }),
    )
    .output(AccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclients: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(AdClientsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
        adClientId: v.string(),
      }),
    )
    .output(AdClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
        adClientId: v.string(),
        includeInactive: v.optional(v.boolean()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(AdUnitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
        adClientId: v.string(),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identity code of this ad unit, not necessarily unique across ad clients.',
            ),
          ),
        ),
        contentAdsSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                backupOption: v.pipe(
                  v.partial(
                    v.object({
                      color: v.pipe(
                        v.string(),
                        v.description(
                          'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                        ),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                        ),
                      ),
                      url: v.pipe(v.string(), v.description('URL to use when type is set to URL.')),
                    }),
                  ),
                  v.description(
                    'The backup option to be used in instances where no ad is available.',
                  ),
                ),
                size: v.pipe(
                  v.string(),
                  v.description(
                    'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
                  ),
                ),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
                  ),
                ),
              }),
            ),
            v.description(
              'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
            ),
          ),
        ),
        customStyle: v.optional(
          v.pipe(
            AdStyleSchema,
            v.description('Custom style information specific to this ad unit.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'adsensehost#adUnit'),
          v.description('Kind of resource this is, in this case adsensehost#adUnit.'),
        ),
        mobileContentAdsSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                markupLanguage: v.pipe(
                  v.string(),
                  v.description('The markup language to use for this ad unit.'),
                ),
                scriptingLanguage: v.pipe(
                  v.string(),
                  v.description('The scripting language to use for this ad unit.'),
                ),
                size: v.pipe(v.string(), v.description('Size of this ad unit.')),
                type: v.pipe(v.string(), v.description('Type of this ad unit.')),
              }),
            ),
            v.description('Settings specific to WAP mobile content ads (AFMC - deprecated).'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of this ad unit.'))),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
            ),
          ),
        ),
      }),
    )
    .output(AdUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
        adClientId: v.string(),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identity code of this ad unit, not necessarily unique across ad clients.',
            ),
          ),
        ),
        contentAdsSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                backupOption: v.pipe(
                  v.partial(
                    v.object({
                      color: v.pipe(
                        v.string(),
                        v.description(
                          'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                        ),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                        ),
                      ),
                      url: v.pipe(v.string(), v.description('URL to use when type is set to URL.')),
                    }),
                  ),
                  v.description(
                    'The backup option to be used in instances where no ad is available.',
                  ),
                ),
                size: v.pipe(
                  v.string(),
                  v.description(
                    'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
                  ),
                ),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
                  ),
                ),
              }),
            ),
            v.description(
              'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
            ),
          ),
        ),
        customStyle: v.optional(
          v.pipe(
            AdStyleSchema,
            v.description('Custom style information specific to this ad unit.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'adsensehost#adUnit'),
          v.description('Kind of resource this is, in this case adsensehost#adUnit.'),
        ),
        mobileContentAdsSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                markupLanguage: v.pipe(
                  v.string(),
                  v.description('The markup language to use for this ad unit.'),
                ),
                scriptingLanguage: v.pipe(
                  v.string(),
                  v.description('The scripting language to use for this ad unit.'),
                ),
                size: v.pipe(v.string(), v.description('Size of this ad unit.')),
                type: v.pipe(v.string(), v.description('Type of this ad unit.')),
              }),
            ),
            v.description('Settings specific to WAP mobile content ads (AFMC - deprecated).'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of this ad unit.'))),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
            ),
          ),
        ),
      }),
    )
    .output(AdUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
        adClientId: v.string(),
        adUnitId: v.string(),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identity code of this ad unit, not necessarily unique across ad clients.',
            ),
          ),
        ),
        contentAdsSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                backupOption: v.pipe(
                  v.partial(
                    v.object({
                      color: v.pipe(
                        v.string(),
                        v.description(
                          'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                        ),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                        ),
                      ),
                      url: v.pipe(v.string(), v.description('URL to use when type is set to URL.')),
                    }),
                  ),
                  v.description(
                    'The backup option to be used in instances where no ad is available.',
                  ),
                ),
                size: v.pipe(
                  v.string(),
                  v.description(
                    'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
                  ),
                ),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
                  ),
                ),
              }),
            ),
            v.description(
              'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
            ),
          ),
        ),
        customStyle: v.optional(
          v.pipe(
            AdStyleSchema,
            v.description('Custom style information specific to this ad unit.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'adsensehost#adUnit'),
          v.description('Kind of resource this is, in this case adsensehost#adUnit.'),
        ),
        mobileContentAdsSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                markupLanguage: v.pipe(
                  v.string(),
                  v.description('The markup language to use for this ad unit.'),
                ),
                scriptingLanguage: v.pipe(
                  v.string(),
                  v.description('The scripting language to use for this ad unit.'),
                ),
                size: v.pipe(v.string(), v.description('Size of this ad unit.')),
                type: v.pipe(v.string(), v.description('Type of this ad unit.')),
              }),
            ),
            v.description('Settings specific to WAP mobile content ads (AFMC - deprecated).'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of this ad unit.'))),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
            ),
          ),
        ),
      }),
    )
    .output(AdUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
        adClientId: v.string(),
        adUnitId: v.string(),
      }),
    )
    .output(AdUnitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
        adClientId: v.string(),
        adUnitId: v.string(),
      }),
    )
    .output(AdUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcode: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
        adClientId: v.string(),
        adUnitId: v.string(),
        hostCustomChannelId: v.optional(v.array(v.string())),
      }),
    )
    .output(AdCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdReports: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.string(),
        startDate: v.string(),
        endDate: v.string(),
        dimension: v.optional(v.array(v.string())),
        filter: v.optional(v.array(v.string())),
        locale: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50000))),
        metric: v.optional(v.array(v.string())),
        sort: v.optional(v.array(v.string())),
        startIndex: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5000))),
      }),
    )
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
