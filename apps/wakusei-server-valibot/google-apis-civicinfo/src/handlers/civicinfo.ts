import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DivisionSearchResponseSchema,
  ElectionsQueryResponseSchema,
  RepresentativeInfoDataSchema,
  RepresentativeInfoResponseSchema,
  VoterInfoResponseSchema,
} from '../components'

export const getCivicinfoV2Divisions = os
  .route({
    method: 'GET',
    path: '/civicinfo/v2/divisions',
    tags: ['divisions'],
    description: 'Searches for political divisions by their natural name or OCD ID.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      query: v.optional(v.string()),
    }),
  )
  .output(DivisionSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCivicinfoV2Elections = os
  .route({
    method: 'GET',
    path: '/civicinfo/v2/elections',
    tags: ['elections'],
    description: 'List of available elections to query.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(ElectionsQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCivicinfoV2Representatives = os
  .route({
    method: 'GET',
    path: '/civicinfo/v2/representatives',
    tags: ['representatives'],
    description:
      'Looks up political geography and representative information for a single address.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      address: v.optional(v.string()),
      includeOffices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      levels: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      roles: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(RepresentativeInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCivicinfoV2RepresentativesOcdId = os
  .route({
    method: 'GET',
    path: '/civicinfo/v2/representatives/{ocdId}',
    tags: ['representatives'],
    description: 'Looks up representative information for a single geographic division.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      ocdId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      levels: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      recursive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      roles: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(RepresentativeInfoDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCivicinfoV2Voterinfo = os
  .route({
    method: 'GET',
    path: '/civicinfo/v2/voterinfo',
    tags: ['elections'],
    description:
      "Looks up information relevant to a voter based on the voter's registered address.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      address: v.string(),
      electionId: v.optional(v.string()),
      officialOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      returnAllAvailableData: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(VoterInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
