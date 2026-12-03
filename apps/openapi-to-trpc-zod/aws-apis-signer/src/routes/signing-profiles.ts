import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListProfilePermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSigningProfilesProfileNamePermissions: t.procedure
    .input(
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
        profileVersion: z
          .string()
          .regex(/^[a-zA-Z0-9]{10}$/)
          .length(10)
          .meta({ description: 'The version of the signing profile.' })
          .exactOptional(),
        action: z
          .string()
          .meta({
            description: 'The AWS Signer action permitted as part of cross-account permissions.',
          }),
        principal: z
          .string()
          .meta({
            description:
              'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
          }),
        revisionId: z
          .string()
          .meta({ description: 'A unique identifier for the current profile revision.' })
          .exactOptional(),
        statementId: z
          .string()
          .meta({ description: 'A unique identifier for the cross-account permission statement.' }),
      }),
    )
    .output(AddProfilePermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigningProfilesProfileName: t.procedure
    .input(
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
        profileOwner: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .exactOptional(),
      }),
    )
    .output(GetSigningProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSigningProfilesProfileName: t.procedure
    .input(
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
        signingMaterial: z
          .object({
            certificateArn: z
              .intersection(
                CertificateArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The ACM certificate that is used to sign your code.' })
          .exactOptional(),
        signatureValidityPeriod: z
          .object({
            value: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: 'The numerical value of the time unit for signature validity.',
                  }),
              )
              .exactOptional(),
            type: z
              .intersection(
                ValidityTypeSchema,
                z.any().meta({ description: 'The time unit for signature validity.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The validity period for a signing job.' })
          .exactOptional(),
        platformId: z
          .string()
          .meta({ description: 'The ID of the signing platform to be created.' }),
        overrides: z
          .object({
            signingConfiguration: z
              .intersection(
                SigningConfigurationOverridesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
                  }),
              )
              .exactOptional(),
            signingImageFormat: z
              .intersection(
                ImageFormatSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Any overrides that are applied to the signing configuration of a code signing platform.',
          })
          .exactOptional(),
        signingParameters: z
          .record(z.string(), SigningParameterValueSchema)
          .meta({
            description:
              'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description: 'Tags to be associated with the signing profile that is being created.',
          })
          .exactOptional(),
      }),
    )
    .output(PutSigningProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSigningProfilesProfileName: t.procedure
    .input(
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigningProfiles: t.procedure
    .input(
      z.object({
        includeCanceled: z.boolean().exactOptional(),
        maxResults: z.int().min(1).max(25).exactOptional(),
        nextToken: z.string().exactOptional(),
        platformId: z.string().exactOptional(),
        statuses: z.array(SigningProfileStatusSchema).exactOptional(),
      }),
    )
    .output(ListSigningProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSigningProfilesProfileNamePermissionsStatementIdRevisionId: t.procedure
    .input(
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
        revisionId: z.string(),
        statementId: z.string(),
      }),
    )
    .output(RemoveProfilePermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSigningProfilesProfileNameRevoke: t.procedure
    .input(
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
        profileVersion: z
          .string()
          .regex(/^[a-zA-Z0-9]{10}$/)
          .length(10)
          .meta({ description: 'The version of the signing profile to be revoked.' }),
        reason: z
          .string()
          .min(1)
          .max(500)
          .meta({ description: 'The reason for revoking a signing profile.' }),
        effectiveTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
