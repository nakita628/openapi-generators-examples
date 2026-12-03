import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DivisionSearchResponseSchema,
  ElectionsQueryResponseSchema,
  RepresentativeInfoDataSchema,
  RepresentativeInfoResponseSchema,
  VoterInfoResponseSchema,
} from '../components'

const t = initTRPC.create()

export const civicinfoRouter = t.router({
  getCivicinfoV2Divisions: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          query: v.string(),
        }),
      ),
    )
    .output(DivisionSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2Elections: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    )
    .output(ElectionsQueryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2Representatives: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          address: v.string(),
          includeOffices: v.boolean(),
          levels: v.array(
            v.picklist([
              'international',
              'country',
              'administrativeArea1',
              'regional',
              'administrativeArea2',
              'locality',
              'subLocality1',
              'subLocality2',
              'special',
            ]),
          ),
          roles: v.array(
            v.picklist([
              'headOfState',
              'headOfGovernment',
              'deputyHeadOfGovernment',
              'governmentOfficer',
              'executiveCouncil',
              'legislatorUpperBody',
              'legislatorLowerBody',
              'highestCourtJudge',
              'judge',
              'schoolBoard',
              'specialPurposeOfficer',
              'otherRole',
            ]),
          ),
        }),
      ),
    )
    .output(RepresentativeInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2RepresentativesOcdId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        ocdId: v.string(),
        levels: v.optional(
          v.array(
            v.picklist([
              'international',
              'country',
              'administrativeArea1',
              'regional',
              'administrativeArea2',
              'locality',
              'subLocality1',
              'subLocality2',
              'special',
            ]),
          ),
        ),
        recursive: v.optional(v.boolean()),
        roles: v.optional(
          v.array(
            v.picklist([
              'headOfState',
              'headOfGovernment',
              'deputyHeadOfGovernment',
              'governmentOfficer',
              'executiveCouncil',
              'legislatorUpperBody',
              'legislatorLowerBody',
              'highestCourtJudge',
              'judge',
              'schoolBoard',
              'specialPurposeOfficer',
              'otherRole',
            ]),
          ),
        ),
      }),
    )
    .output(RepresentativeInfoDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2Voterinfo: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        address: v.string(),
        electionId: v.optional(v.string()),
        officialOnly: v.optional(v.boolean()),
        returnAllAvailableData: v.optional(v.boolean()),
      }),
    )
    .output(VoterInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
