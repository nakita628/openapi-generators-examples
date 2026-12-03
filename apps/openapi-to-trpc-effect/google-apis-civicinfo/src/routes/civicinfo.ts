import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DivisionSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2Elections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ElectionsQueryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2Representatives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(Schema.String),
          includeOffices: Schema.optionalKey(Schema.Boolean),
          levels: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          roles: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(RepresentativeInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2RepresentativesOcdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          ocdId: Schema.String,
          levels: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          recursive: Schema.optionalKey(Schema.Boolean),
          roles: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(RepresentativeInfoDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2Voterinfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          address: Schema.String,
          electionId: Schema.optionalKey(Schema.String),
          officialOnly: Schema.optionalKey(Schema.Boolean),
          returnAllAvailableData: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoterInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
