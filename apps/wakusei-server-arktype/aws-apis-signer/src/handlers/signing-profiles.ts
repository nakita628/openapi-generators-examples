import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddProfilePermissionResponseSchema,
  CertificateArnSchema,
  GetSigningProfileResponseSchema,
  ImageFormatSchema,
  IntegerSchema,
  ListProfilePermissionsResponseSchema,
  ListSigningProfilesResponseSchema,
  PutSigningProfileResponseSchema,
  RemoveProfilePermissionResponseSchema,
  SigningConfigurationOverridesSchema,
  SigningParameterValueSchema,
  SigningProfileStatusSchema,
  TagValueSchema,
  ValidityTypeSchema,
} from '../components'

export const getSigningProfilesProfileNamePermissions = os
  .route({
    method: 'GET',
    path: '/signing-profiles/{profileName}/permissions',
    description: 'Lists the cross-account permissions associated with a signing profile.',
    successDescription: 'Success',
  })
  .input(
    type({
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'nextToken?': type('string'),
    }),
  )
  .output(ListProfilePermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSigningProfilesProfileNamePermissions = os
  .route({
    method: 'POST',
    path: '/signing-profiles/{profileName}/permissions',
    description: 'Adds cross-account permissions to a signing profile.',
    successDescription: 'Success',
  })
  .input(
    type({
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'profileVersion?': type('string')
        .and(/^[a-zA-Z0-9]{10}$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
        .describe('The version of the signing profile.'),
      action: type('string').describe(
        'The AWS Signer action permitted as part of cross-account permissions.',
      ),
      principal: type('string').describe(
        'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
      ),
      'revisionId?': type('string').describe(
        'A unique identifier for the current profile revision.',
      ),
      statementId: type('string').describe(
        'A unique identifier for the cross-account permission statement.',
      ),
    }),
  )
  .output(AddProfilePermissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSigningProfilesProfileName = os
  .route({
    method: 'GET',
    path: '/signing-profiles/{profileName}',
    description: 'Returns information on a specific signing profile.',
    successDescription: 'Success',
  })
  .input(
    type({
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'profileOwner?': type('string')
        .and(/^[0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
    }),
  )
  .output(GetSigningProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSigningProfilesProfileName = os
  .route({
    method: 'PUT',
    path: '/signing-profiles/{profileName}',
    description:
      'Creates a signing profile. A signing profile is a code signing template that can be used to carry out a pre-defined signing job. For more information, see <a href="http://docs.aws.amazon.com/signer/latest/developerguide/gs-profile.html">http://docs.aws.amazon.com/signer/latest/developerguide/gs-profile.html</a> ',
    successDescription: 'Success',
  })
  .input(
    type({
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'signingMaterial?': type({
        'certificateArn?': type(CertificateArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
          ),
        ),
      }).describe('The ACM certificate that is used to sign your code.'),
      'signatureValidityPeriod?': type({
        'value?': type(IntegerSchema).and(
          type('unknown').describe('The numerical value of the time unit for signature validity.'),
        ),
        'type?': type(ValidityTypeSchema).and(
          type('unknown').describe('The time unit for signature validity.'),
        ),
      }).describe('The validity period for a signing job.'),
      platformId: type('string').describe('The ID of the signing platform to be created.'),
      'overrides?': type({
        'signingConfiguration?': type(SigningConfigurationOverridesSchema).and(
          type('unknown').describe(
            'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
          ),
        ),
        'signingImageFormat?': type(ImageFormatSchema).and(
          type('unknown').describe(
            'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
          ),
        ),
      }).describe(
        'Any overrides that are applied to the signing configuration of a code signing platform.',
      ),
      'signingParameters?': type({ '[string]': SigningParameterValueSchema }).describe(
        'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Tags to be associated with the signing profile that is being created.',
      ),
    }),
  )
  .output(PutSigningProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSigningProfilesProfileName = os
  .route({
    method: 'DELETE',
    path: '/signing-profiles/{profileName}',
    description:
      'Changes the state of an <code>ACTIVE</code> signing profile to <code>CANCELED</code>. A canceled profile is still viewable with the <code>ListSigningProfiles</code> operation, but it cannot perform new signing jobs, and is deleted two years after cancelation.',
    successDescription: 'Success',
  })
  .input(
    type({
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSigningProfiles = os
  .route({
    method: 'GET',
    path: '/signing-profiles',
    description:
      'Lists all available signing profiles in your AWS account. Returns only profiles with an <code>ACTIVE</code> status unless the <code>includeCanceled</code> request field is set to <code>true</code>. If additional jobs remain to be listed, code signing returns a <code>nextToken</code> value. Use this value in subsequent calls to <code>ListSigningJobs</code> to fetch the remaining values. You can continue calling <code>ListSigningJobs</code> with your <code>maxResults</code> parameter and with new values that code signing returns in the <code>nextToken</code> parameter until all of your signing jobs have been returned.',
    successDescription: 'Success',
  })
  .input(
    type({
      'includeCanceled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': type('string'),
      'platformId?': type('string'),
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SigningProfileStatusSchema).array(),
      ),
    }),
  )
  .output(ListSigningProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSigningProfilesProfileNamePermissionsStatementIdRevisionId = os
  .route({
    method: 'DELETE',
    path: '/signing-profiles/{profileName}/permissions/{statementId}#revisionId',
    description: 'Removes cross-account permissions from a signing profile.',
    successDescription: 'Success',
  })
  .input(
    type({
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      statementId: type('string'),
      revisionId: type('string'),
    }),
  )
  .output(RemoveProfilePermissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSigningProfilesProfileNameRevoke = os
  .route({
    method: 'PUT',
    path: '/signing-profiles/{profileName}/revoke',
    description:
      'Changes the state of a signing profile to REVOKED. This indicates that signatures generated using the signing profile after an effective start date are no longer valid.',
    successDescription: 'Success',
  })
  .input(
    type({
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      profileVersion: type('string')
        .and(/^[a-zA-Z0-9]{10}$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
        .describe('The version of the signing profile to be revoked.'),
      reason: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('The reason for revoking a signing profile.'),
      effectiveTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
