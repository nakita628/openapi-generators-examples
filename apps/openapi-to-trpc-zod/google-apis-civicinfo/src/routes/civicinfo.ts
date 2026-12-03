import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(DivisionSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2Elections: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ElectionsQueryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2Representatives: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        address: z.string().exactOptional(),
        includeOffices: z.boolean().exactOptional(),
        levels: z
          .array(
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
          )
          .exactOptional(),
        roles: z
          .array(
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
          )
          .exactOptional(),
      }),
    )
    .output(RepresentativeInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2RepresentativesOcdId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ocdId: z.string(),
        levels: z
          .array(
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
          )
          .exactOptional(),
        recursive: z.boolean().exactOptional(),
        roles: z
          .array(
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
          )
          .exactOptional(),
      }),
    )
    .output(RepresentativeInfoDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2Voterinfo: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        address: z.string(),
        electionId: z.string().exactOptional(),
        officialOnly: z.boolean().exactOptional(),
        returnAllAvailableData: z.boolean().exactOptional(),
      }),
    )
    .output(VoterInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
