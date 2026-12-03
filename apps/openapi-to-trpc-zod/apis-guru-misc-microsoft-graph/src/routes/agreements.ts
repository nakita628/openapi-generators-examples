import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphAgreementAcceptanceCollectionResponseSchema,
  MicrosoftGraphAgreementAcceptanceSchema,
  MicrosoftGraphAgreementCollectionResponseSchema,
  MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema,
  MicrosoftGraphAgreementFileLocalizationSchema,
  MicrosoftGraphAgreementFileSchema,
  MicrosoftGraphAgreementFileVersionCollectionResponseSchema,
  MicrosoftGraphAgreementFileVersionSchema,
  MicrosoftGraphAgreementSchema,
} from '../components'

const t = initTRPC.create()

export const agreementsRouter = t.router({
  getAgreements: t.procedure
    .input(
      z.object({
        $search: z.string().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'displayName',
              'isPerDeviceAcceptanceRequired',
              'isViewingBeforeAcceptanceRequired',
              'termsExpiration',
              'userReacceptRequiredFrequency',
              'acceptances',
              'file',
              'files',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreements: t.procedure
    .input(MicrosoftGraphAgreementSchema)
    .output(MicrosoftGraphAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementId: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'displayName',
              'isPerDeviceAcceptanceRequired',
              'isViewingBeforeAcceptanceRequired',
              'termsExpiration',
              'userReacceptRequiredFrequency',
              'acceptances',
              'file',
              'files',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementId: t.procedure
    .input(z.object({ 'agreement-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementId: t.procedure
    .input(z.object({ 'agreement-id': z.string(), body: MicrosoftGraphAgreementSchema }))
    .output(MicrosoftGraphAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdAcceptances: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'agreementFileId',
              'agreementFileId desc',
              'agreementId',
              'agreementId desc',
              'deviceDisplayName',
              'deviceDisplayName desc',
              'deviceId',
              'deviceId desc',
              'deviceOSType',
              'deviceOSType desc',
              'deviceOSVersion',
              'deviceOSVersion desc',
              'expirationDateTime',
              'expirationDateTime desc',
              'recordedDateTime',
              'recordedDateTime desc',
              'state',
              'state desc',
              'userDisplayName',
              'userDisplayName desc',
              'userEmail',
              'userEmail desc',
              'userId',
              'userId desc',
              'userPrincipalName',
              'userPrincipalName desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'agreementFileId',
              'agreementId',
              'deviceDisplayName',
              'deviceId',
              'deviceOSType',
              'deviceOSVersion',
              'expirationDateTime',
              'recordedDateTime',
              'state',
              'userDisplayName',
              'userEmail',
              'userId',
              'userPrincipalName',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdAcceptances: t.procedure
    .input(z.object({ 'agreement-id': z.string(), body: MicrosoftGraphAgreementAcceptanceSchema }))
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdAcceptancesCount: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementAcceptance-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'agreementFileId',
              'agreementId',
              'deviceDisplayName',
              'deviceId',
              'deviceOSType',
              'deviceOSVersion',
              'expirationDateTime',
              'recordedDateTime',
              'state',
              'userDisplayName',
              'userEmail',
              'userId',
              'userPrincipalName',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(z.object({ 'agreement-id': z.string(), 'agreementAcceptance-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementAcceptance-id': z.string(),
        body: MicrosoftGraphAgreementAcceptanceSchema,
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFile: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'displayName',
              'fileData',
              'fileName',
              'isDefault',
              'isMajorVersion',
              'language',
              'localizations',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'localizations']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdFile: t.procedure
    .input(z.object({ 'agreement-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdFile: t.procedure
    .input(z.object({ 'agreement-id': z.string(), body: MicrosoftGraphAgreementFileSchema }))
    .output(MicrosoftGraphAgreementFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizations: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'displayName',
              'displayName desc',
              'fileData',
              'fileData desc',
              'fileName',
              'fileName desc',
              'isDefault',
              'isDefault desc',
              'isMajorVersion',
              'isMajorVersion desc',
              'language',
              'language desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'displayName',
              'fileData',
              'fileName',
              'isDefault',
              'isMajorVersion',
              'language',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'versions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFileLocalizations: t.procedure
    .input(
      z.object({ 'agreement-id': z.string(), body: MicrosoftGraphAgreementFileLocalizationSchema }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsCount: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'displayName',
              'fileData',
              'fileName',
              'isDefault',
              'isMajorVersion',
              'language',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'versions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId: t.procedure
    .input(z.object({ 'agreement-id': z.string(), 'agreementFileLocalization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        body: MicrosoftGraphAgreementFileLocalizationSchema,
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'displayName',
              'displayName desc',
              'fileData',
              'fileData desc',
              'fileName',
              'fileName desc',
              'isDefault',
              'isDefault desc',
              'isMajorVersion',
              'isMajorVersion desc',
              'language',
              'language desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'displayName',
              'fileData',
              'fileName',
              'isDefault',
              'isMajorVersion',
              'language',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementFileVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        body: MicrosoftGraphAgreementFileVersionSchema,
      }),
    )
    .output(MicrosoftGraphAgreementFileVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsCount: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          'agreementFileVersion-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdDateTime',
                'displayName',
                'fileData',
                'fileName',
                'isDefault',
                'isMajorVersion',
                'language',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          'agreementFileVersion-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          'agreementFileVersion-id': z.string(),
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAgreementsAgreementIdFiles: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'displayName',
              'displayName desc',
              'fileData',
              'fileData desc',
              'fileName',
              'fileName desc',
              'isDefault',
              'isDefault desc',
              'isMajorVersion',
              'isMajorVersion desc',
              'language',
              'language desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'displayName',
              'fileData',
              'fileName',
              'isDefault',
              'isMajorVersion',
              'language',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'versions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFiles: t.procedure
    .input(
      z.object({ 'agreement-id': z.string(), body: MicrosoftGraphAgreementFileLocalizationSchema }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesCount: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'displayName',
              'fileData',
              'fileName',
              'isDefault',
              'isMajorVersion',
              'language',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'versions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(z.object({ 'agreement-id': z.string(), 'agreementFileLocalization-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        body: MicrosoftGraphAgreementFileLocalizationSchema,
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'displayName',
              'displayName desc',
              'fileData',
              'fileData desc',
              'fileName',
              'fileName desc',
              'isDefault',
              'isDefault desc',
              'isMajorVersion',
              'isMajorVersion desc',
              'language',
              'language desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'displayName',
              'fileData',
              'fileName',
              'isDefault',
              'isMajorVersion',
              'language',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAgreementFileVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        body: MicrosoftGraphAgreementFileVersionSchema,
      }),
    )
    .output(MicrosoftGraphAgreementFileVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsCount: t.procedure
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          'agreementFileVersion-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdDateTime',
                'displayName',
                'fileData',
                'fileName',
                'isDefault',
                'isMajorVersion',
                'language',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          'agreementFileVersion-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        z.object({
          'agreement-id': z.string(),
          'agreementFileLocalization-id': z.string(),
          'agreementFileVersion-id': z.string(),
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
