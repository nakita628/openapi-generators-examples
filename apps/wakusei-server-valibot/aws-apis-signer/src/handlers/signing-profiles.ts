import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      profileName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_]{2,}/),
        v.minCodePoints(2),
        v.maxCodePoints(64),
      ),
      nextToken: v.optional(v.string()),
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
    v.object({
      profileName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_]{2,}/),
        v.minCodePoints(2),
        v.maxCodePoints(64),
      ),
      profileVersion: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{10}$/), v.codePoints(10)),
          v.description('The version of the signing profile.'),
        ),
      ),
      action: v.pipe(
        v.string(),
        v.description('The AWS Signer action permitted as part of cross-account permissions.'),
      ),
      principal: v.pipe(
        v.string(),
        v.description(
          'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
        ),
      ),
      revisionId: v.optional(
        v.pipe(v.string(), v.description('A unique identifier for the current profile revision.')),
      ),
      statementId: v.pipe(
        v.string(),
        v.description('A unique identifier for the cross-account permission statement.'),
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
    v.object({
      profileName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_]{2,}/),
        v.minCodePoints(2),
        v.maxCodePoints(64),
      ),
      profileOwner: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12))),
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
    v.object({
      profileName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_]{2,}/),
        v.minCodePoints(2),
        v.maxCodePoints(64),
      ),
      signingMaterial: v.optional(
        v.pipe(
          v.partial(
            v.object({
              certificateArn: v.intersect([
                CertificateArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The ACM certificate that is used to sign your code.'),
        ),
      ),
      signatureValidityPeriod: v.optional(
        v.pipe(
          v.partial(
            v.object({
              value: v.intersect([
                IntegerSchema,
                v.pipe(
                  v.any(),
                  v.description('The numerical value of the time unit for signature validity.'),
                ),
              ]),
              type: v.intersect([
                ValidityTypeSchema,
                v.pipe(v.any(), v.description('The time unit for signature validity.')),
              ]),
            }),
          ),
          v.description('The validity period for a signing job.'),
        ),
      ),
      platformId: v.pipe(
        v.string(),
        v.description('The ID of the signing platform to be created.'),
      ),
      overrides: v.optional(
        v.pipe(
          v.partial(
            v.object({
              signingConfiguration: v.intersect([
                SigningConfigurationOverridesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
                  ),
                ),
              ]),
              signingImageFormat: v.intersect([
                ImageFormatSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Any overrides that are applied to the signing configuration of a code signing platform.',
          ),
        ),
      ),
      signingParameters: v.optional(
        v.pipe(
          v.record(v.string(), SigningParameterValueSchema),
          v.description(
            'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('Tags to be associated with the signing profile that is being created.'),
        ),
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
    v.object({
      profileName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_]{2,}/),
        v.minCodePoints(2),
        v.maxCodePoints(64),
      ),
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
    v.object({
      includeCanceled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
      ),
      nextToken: v.optional(v.string()),
      platformId: v.optional(v.string()),
      statuses: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SigningProfileStatusSchema),
        ),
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
    v.object({
      profileName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_]{2,}/),
        v.minCodePoints(2),
        v.maxCodePoints(64),
      ),
      statementId: v.string(),
      revisionId: v.string(),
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
    v.object({
      profileName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_]{2,}/),
        v.minCodePoints(2),
        v.maxCodePoints(64),
      ),
      profileVersion: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{10}$/), v.codePoints(10)),
        v.description('The version of the signing profile to be revoked.'),
      ),
      reason: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description('The reason for revoking a signing profile.'),
      ),
      effectiveTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
