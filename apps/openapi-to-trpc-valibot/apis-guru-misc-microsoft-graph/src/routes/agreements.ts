import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $search: v.string(),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
      v.object({
        'agreement-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementId: t.procedure
    .input(v.object({ 'agreement-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementId: t.procedure
    .input(v.object({ 'agreement-id': v.string(), body: MicrosoftGraphAgreementSchema }))
    .output(MicrosoftGraphAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdAcceptances: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdAcceptances: t.procedure
    .input(v.object({ 'agreement-id': v.string(), body: MicrosoftGraphAgreementAcceptanceSchema }))
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdAcceptancesCount: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementAcceptance-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(v.object({ 'agreement-id': v.string(), 'agreementAcceptance-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementAcceptance-id': v.string(),
        body: MicrosoftGraphAgreementAcceptanceSchema,
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFile: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'localizations'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdFile: t.procedure
    .input(v.object({ 'agreement-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdFile: t.procedure
    .input(v.object({ 'agreement-id': v.string(), body: MicrosoftGraphAgreementFileSchema }))
    .output(MicrosoftGraphAgreementFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizations: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'versions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFileLocalizations: t.procedure
    .input(
      v.object({ 'agreement-id': v.string(), body: MicrosoftGraphAgreementFileLocalizationSchema }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsCount: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'versions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId: t.procedure
    .input(v.object({ 'agreement-id': v.string(), 'agreementFileLocalization-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        body: MicrosoftGraphAgreementFileLocalizationSchema,
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'displayName',
                'fileData',
                'fileName',
                'isDefault',
                'isMajorVersion',
                'language',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementFileVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        body: MicrosoftGraphAgreementFileVersionSchema,
      }),
    )
    .output(MicrosoftGraphAgreementFileVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsCount: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          'agreementFileVersion-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'displayName',
                  'fileData',
                  'fileName',
                  'isDefault',
                  'isMajorVersion',
                  'language',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          'agreementFileVersion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          'agreementFileVersion-id': v.string(),
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAgreementsAgreementIdFiles: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'versions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFiles: t.procedure
    .input(
      v.object({ 'agreement-id': v.string(), body: MicrosoftGraphAgreementFileLocalizationSchema }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesCount: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'versions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(v.object({ 'agreement-id': v.string(), 'agreementFileLocalization-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        body: MicrosoftGraphAgreementFileLocalizationSchema,
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'displayName',
                'fileData',
                'fileName',
                'isDefault',
                'isMajorVersion',
                'language',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAgreementFileVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        body: MicrosoftGraphAgreementFileVersionSchema,
      }),
    )
    .output(MicrosoftGraphAgreementFileVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsCount: t.procedure
    .input(
      v.object({
        'agreement-id': v.string(),
        'agreementFileLocalization-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          'agreementFileVersion-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'displayName',
                  'fileData',
                  'fileName',
                  'isDefault',
                  'isMajorVersion',
                  'language',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          'agreementFileVersion-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        v.object({
          'agreement-id': v.string(),
          'agreementFileLocalization-id': v.string(),
          'agreementFileVersion-id': v.string(),
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
