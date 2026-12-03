import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const signingProfilesRouter = t.router({
  getSigningProfilesProfileNamePermissions: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSigningProfilesProfileNamePermissions: t.procedure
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
          v.pipe(
            v.string(),
            v.description('A unique identifier for the current profile revision.'),
          ),
        ),
        statementId: v.pipe(
          v.string(),
          v.description('A unique identifier for the cross-account permission statement.'),
        ),
      }),
    )
    .output(AddProfilePermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigningProfilesProfileName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSigningProfilesProfileName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSigningProfilesProfileName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigningProfiles: t.procedure
    .input(
      v.partial(
        v.object({
          includeCanceled: v.boolean(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
          nextToken: v.string(),
          platformId: v.string(),
          statuses: v.array(SigningProfileStatusSchema),
        }),
      ),
    )
    .output(ListSigningProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSigningProfilesProfileNamePermissionsStatementIdRevisionId: t.procedure
    .input(
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
        revisionId: v.string(),
        statementId: v.string(),
      }),
    )
    .output(RemoveProfilePermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSigningProfilesProfileNameRevoke: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
