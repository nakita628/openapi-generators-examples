import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        filterAdClientId: z.array(z.string()),
      }),
    )
    .output(AccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclients: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        maxResults: z.int().min(0).max(10000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(AdClientsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
      }),
    )
    .output(AdClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        includeInactive: z.boolean().exactOptional(),
        maxResults: z.int().min(0).max(10000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(AdUnitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        code: z
          .string()
          .meta({
            description: 'Identity code of this ad unit, not necessarily unique across ad clients.',
          })
          .exactOptional(),
        contentAdsSettings: z
          .object({
            backupOption: z
              .object({
                color: z
                  .string()
                  .meta({
                    description:
                      'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                  })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({ description: 'URL to use when type is set to URL.' })
                  .exactOptional(),
              })
              .meta({
                description: 'The backup option to be used in instances where no ad is available.',
              })
              .exactOptional(),
            size: z
              .string()
              .meta({
                description:
                  'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
          })
          .exactOptional(),
        customStyle: AdStyleSchema.meta({
          description: 'Custom style information specific to this ad unit.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adsensehost#adUnit')
          .meta({ description: 'Kind of resource this is, in this case adsensehost#adUnit.' })
          .exactOptional(),
        mobileContentAdsSettings: z
          .object({
            markupLanguage: z
              .string()
              .meta({ description: 'The markup language to use for this ad unit.' })
              .exactOptional(),
            scriptingLanguage: z
              .string()
              .meta({ description: 'The scripting language to use for this ad unit.' })
              .exactOptional(),
            size: z.string().meta({ description: 'Size of this ad unit.' }).exactOptional(),
            type: z.string().meta({ description: 'Type of this ad unit.' }).exactOptional(),
          })
          .meta({ description: 'Settings specific to WAP mobile content ads (AFMC - deprecated).' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this ad unit.' }).exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
          })
          .exactOptional(),
      }),
    )
    .output(AdUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        code: z
          .string()
          .meta({
            description: 'Identity code of this ad unit, not necessarily unique across ad clients.',
          })
          .exactOptional(),
        contentAdsSettings: z
          .object({
            backupOption: z
              .object({
                color: z
                  .string()
                  .meta({
                    description:
                      'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                  })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({ description: 'URL to use when type is set to URL.' })
                  .exactOptional(),
              })
              .meta({
                description: 'The backup option to be used in instances where no ad is available.',
              })
              .exactOptional(),
            size: z
              .string()
              .meta({
                description:
                  'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
          })
          .exactOptional(),
        customStyle: AdStyleSchema.meta({
          description: 'Custom style information specific to this ad unit.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adsensehost#adUnit')
          .meta({ description: 'Kind of resource this is, in this case adsensehost#adUnit.' })
          .exactOptional(),
        mobileContentAdsSettings: z
          .object({
            markupLanguage: z
              .string()
              .meta({ description: 'The markup language to use for this ad unit.' })
              .exactOptional(),
            scriptingLanguage: z
              .string()
              .meta({ description: 'The scripting language to use for this ad unit.' })
              .exactOptional(),
            size: z.string().meta({ description: 'Size of this ad unit.' }).exactOptional(),
            type: z.string().meta({ description: 'Type of this ad unit.' }).exactOptional(),
          })
          .meta({ description: 'Settings specific to WAP mobile content ads (AFMC - deprecated).' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this ad unit.' }).exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
          })
          .exactOptional(),
      }),
    )
    .output(AdUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        adUnitId: z.string(),
        code: z
          .string()
          .meta({
            description: 'Identity code of this ad unit, not necessarily unique across ad clients.',
          })
          .exactOptional(),
        contentAdsSettings: z
          .object({
            backupOption: z
              .object({
                color: z
                  .string()
                  .meta({
                    description:
                      'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                  })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({ description: 'URL to use when type is set to URL.' })
                  .exactOptional(),
              })
              .meta({
                description: 'The backup option to be used in instances where no ad is available.',
              })
              .exactOptional(),
            size: z
              .string()
              .meta({
                description:
                  'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
          })
          .exactOptional(),
        customStyle: AdStyleSchema.meta({
          description: 'Custom style information specific to this ad unit.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adsensehost#adUnit')
          .meta({ description: 'Kind of resource this is, in this case adsensehost#adUnit.' })
          .exactOptional(),
        mobileContentAdsSettings: z
          .object({
            markupLanguage: z
              .string()
              .meta({ description: 'The markup language to use for this ad unit.' })
              .exactOptional(),
            scriptingLanguage: z
              .string()
              .meta({ description: 'The scripting language to use for this ad unit.' })
              .exactOptional(),
            size: z.string().meta({ description: 'Size of this ad unit.' }).exactOptional(),
            type: z.string().meta({ description: 'Type of this ad unit.' }).exactOptional(),
          })
          .meta({ description: 'Settings specific to WAP mobile content ads (AFMC - deprecated).' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this ad unit.' }).exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
          })
          .exactOptional(),
      }),
    )
    .output(AdUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        adUnitId: z.string(),
      }),
    )
    .output(AdUnitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        adUnitId: z.string(),
      }),
    )
    .output(AdUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcode: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        adClientId: z.string(),
        adUnitId: z.string(),
        hostCustomChannelId: z.array(z.string()).exactOptional(),
      }),
    )
    .output(AdCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdReports: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        startDate: z.string(),
        endDate: z.string(),
        dimension: z.array(z.string()).exactOptional(),
        filter: z.array(z.string()).exactOptional(),
        locale: z.string().exactOptional(),
        maxResults: z.int().min(0).max(50000).exactOptional(),
        metric: z.array(z.string()).exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        startIndex: z.int().min(0).max(5000).exactOptional(),
      }),
    )
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
