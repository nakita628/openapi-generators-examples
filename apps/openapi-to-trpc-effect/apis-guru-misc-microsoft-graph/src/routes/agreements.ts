import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreements: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAgreementSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'agreement-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'agreement-id': Schema.String, body: MicrosoftGraphAgreementSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdAcceptances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdAcceptances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          body: MicrosoftGraphAgreementAcceptanceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdAcceptancesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementAcceptance-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'agreement-id': Schema.String, 'agreementAcceptance-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementAcceptance-id': Schema.String,
          body: MicrosoftGraphAgreementAcceptanceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementAcceptanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'localizations'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'agreement-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'agreement-id': Schema.String, body: MicrosoftGraphAgreementFileSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'versions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFileLocalizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          body: MicrosoftGraphAgreementFileLocalizationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementFileLocalization-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'versions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementFileLocalization-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementFileLocalization-id': Schema.String,
          body: MicrosoftGraphAgreementFileLocalizationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementFileLocalization-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'displayName',
                'fileData',
                'fileName',
                'isDefault',
                'isMajorVersion',
                'language',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementFileLocalization-id': Schema.String,
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementFileLocalization-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            'agreementFileVersion-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'displayName',
                  'fileData',
                  'fileName',
                  'isDefault',
                  'isMajorVersion',
                  'language',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            'agreementFileVersion-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            'agreementFileVersion-id': Schema.String,
            body: MicrosoftGraphAgreementFileVersionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAgreementsAgreementIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'versions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          body: MicrosoftGraphAgreementFileLocalizationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementFileLocalization-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'versions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementFileLocalization-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementFileLocalization-id': Schema.String,
          body: MicrosoftGraphAgreementFileLocalizationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileLocalizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementFileLocalization-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'displayName',
                'fileData',
                'fileName',
                'isDefault',
                'isMajorVersion',
                'language',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementFileLocalization-id': Schema.String,
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'agreement-id': Schema.String,
          'agreementFileLocalization-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            'agreementFileVersion-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'displayName',
                  'fileData',
                  'fileName',
                  'isDefault',
                  'isMajorVersion',
                  'language',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            'agreementFileVersion-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'agreement-id': Schema.String,
            'agreementFileLocalization-id': Schema.String,
            'agreementFileVersion-id': Schema.String,
            body: MicrosoftGraphAgreementFileVersionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAgreementFileVersionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
