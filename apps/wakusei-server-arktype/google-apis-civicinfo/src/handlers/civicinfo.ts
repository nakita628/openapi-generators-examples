import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'query?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'address?': type('string'),
      'includeOffices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'levels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'international' | 'country' | 'administrativeArea1' | 'regional' | 'administrativeArea2' | 'locality' | 'subLocality1' | 'subLocality2' | 'special'",
        ).array(),
      ),
      'roles?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'headOfState' | 'headOfGovernment' | 'deputyHeadOfGovernment' | 'governmentOfficer' | 'executiveCouncil' | 'legislatorUpperBody' | 'legislatorLowerBody' | 'highestCourtJudge' | 'judge' | 'schoolBoard' | 'specialPurposeOfficer' | 'otherRole'",
        ).array(),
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
    type({
      ocdId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'levels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'international' | 'country' | 'administrativeArea1' | 'regional' | 'administrativeArea2' | 'locality' | 'subLocality1' | 'subLocality2' | 'special'",
        ).array(),
      ),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'roles?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'headOfState' | 'headOfGovernment' | 'deputyHeadOfGovernment' | 'governmentOfficer' | 'executiveCouncil' | 'legislatorUpperBody' | 'legislatorLowerBody' | 'highestCourtJudge' | 'judge' | 'schoolBoard' | 'specialPurposeOfficer' | 'otherRole'",
        ).array(),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      address: type('string'),
      'electionId?': type('string'),
      'officialOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'returnAllAvailableData?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(VoterInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
