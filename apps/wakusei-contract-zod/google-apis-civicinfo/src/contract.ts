import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DivisionSearchResponseSchema,
  ElectionsQueryResponseSchema,
  RepresentativeInfoDataSchema,
  RepresentativeInfoResponseSchema,
  VoterInfoResponseSchema,
} from './components'

export const contract = {
  getCivicinfoV2Divisions: oc
    .route({
      method: 'GET',
      path: '/civicinfo/v2/divisions',
      tags: ['divisions'],
      description: 'Searches for political divisions by their natural name or OCD ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(DivisionSearchResponseSchema),
  getCivicinfoV2Elections: oc
    .route({
      method: 'GET',
      path: '/civicinfo/v2/elections',
      tags: ['elections'],
      description: 'List of available elections to query.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ElectionsQueryResponseSchema),
  getCivicinfoV2Representatives: oc
    .route({
      method: 'GET',
      path: '/civicinfo/v2/representatives',
      tags: ['representatives'],
      description:
        'Looks up political geography and representative information for a single address.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        address: z.string().exactOptional(),
        includeOffices: z.stringbool().exactOptional(),
        levels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        roles: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(RepresentativeInfoResponseSchema),
  getCivicinfoV2RepresentativesOcdId: oc
    .route({
      method: 'GET',
      path: '/civicinfo/v2/representatives/{ocdId}',
      tags: ['representatives'],
      description: 'Looks up representative information for a single geographic division.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        ocdId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        levels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        recursive: z.stringbool().exactOptional(),
        roles: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(RepresentativeInfoDataSchema),
  getCivicinfoV2Voterinfo: oc
    .route({
      method: 'GET',
      path: '/civicinfo/v2/voterinfo',
      tags: ['elections'],
      description:
        "Looks up information relevant to a voter based on the voter's registered address.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        address: z.string(),
        electionId: z.string().exactOptional(),
        officialOnly: z.stringbool().exactOptional(),
        returnAllAvailableData: z.stringbool().exactOptional(),
      }),
    )
    .output(VoterInfoResponseSchema),
}
