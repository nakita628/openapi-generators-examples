import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphAgreementSchema } from '../components'

export const getAgreements = os
  .route({
    method: 'GET',
    path: '/agreements',
    tags: ['agreements.agreement'],
    summary: 'Get entities from agreements',
  })
  .input(
    z.object({
      $search: z.string().exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgreements = os
  .route({
    method: 'POST',
    path: '/agreements',
    tags: ['agreements.agreement'],
    summary: 'Add new entity to agreements',
    successStatus: 201,
  })
  .input(MicrosoftGraphAgreementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementId = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}',
    tags: ['agreements.agreement'],
    summary: 'Get entity from agreements by key',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAgreementsAgreementId = os
  .route({
    method: 'DELETE',
    path: '/agreements/{agreement-id}',
    tags: ['agreements.agreement'],
    summary: 'Delete entity from agreements',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'agreement-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgreementsAgreementId = os
  .route({
    method: 'PATCH',
    path: '/agreements/{agreement-id}',
    tags: ['agreements.agreement'],
    summary: 'Update entity in agreements',
  })
  .input(z.object({ 'agreement-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdAcceptances = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}/acceptances',
    tags: ['agreements.agreementAcceptance'],
    summary: 'List acceptances',
    description: 'Get the details about the acceptance records for a specific agreement.',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgreementsAgreementIdAcceptances = os
  .route({
    method: 'POST',
    path: '/agreements/{agreement-id}/acceptances',
    tags: ['agreements.agreementAcceptance'],
    summary: 'Create new navigation property to acceptances for agreements',
    successStatus: 201,
  })
  .input(z.object({ 'agreement-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdAcceptancesCount = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}/acceptances/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdAcceptancesAgreementAcceptanceId = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}/acceptances/{agreementAcceptance-id}',
    tags: ['agreements.agreementAcceptance'],
    summary: 'Get acceptances from agreements',
    description: 'Read-only. Information about acceptances of this agreement.',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      'agreementAcceptance-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAgreementsAgreementIdAcceptancesAgreementAcceptanceId = os
  .route({
    method: 'DELETE',
    path: '/agreements/{agreement-id}/acceptances/{agreementAcceptance-id}',
    tags: ['agreements.agreementAcceptance'],
    summary: 'Delete navigation property acceptances for agreements',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'agreement-id': z.string(), 'agreementAcceptance-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgreementsAgreementIdAcceptancesAgreementAcceptanceId = os
  .route({
    method: 'PATCH',
    path: '/agreements/{agreement-id}/acceptances/{agreementAcceptance-id}',
    tags: ['agreements.agreementAcceptance'],
    summary: 'Update the navigation property acceptances in agreements',
  })
  .input(z.object({ 'agreement-id': z.string(), 'agreementAcceptance-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdFile = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}/file',
    tags: ['agreements.agreementFile'],
    summary: 'Get agreementFile',
    description:
      'Retrieve the details of the default file for an agreement, including the language and version information. The file information is specified through the agreementFile object.',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'localizations']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAgreementsAgreementIdFile = os
  .route({
    method: 'DELETE',
    path: '/agreements/{agreement-id}/file',
    tags: ['agreements.agreementFile'],
    summary: 'Delete navigation property file for agreements',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'agreement-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgreementsAgreementIdFile = os
  .route({
    method: 'PATCH',
    path: '/agreements/{agreement-id}/file',
    tags: ['agreements.agreementFile'],
    summary: 'Update the navigation property file in agreements',
  })
  .input(z.object({ 'agreement-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdFileLocalizations = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}/file/localizations',
    tags: ['agreements.agreementFile'],
    summary: 'Get localizations from agreements',
    description:
      'The localized version of the terms of use agreement files attached to the agreement.',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['*', 'versions'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgreementsAgreementIdFileLocalizations = os
  .route({
    method: 'POST',
    path: '/agreements/{agreement-id}/file/localizations',
    tags: ['agreements.agreementFile'],
    summary: 'Create new navigation property to localizations for agreements',
    successStatus: 201,
  })
  .input(z.object({ 'agreement-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdFileLocalizationsCount = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}/file/localizations/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}',
    tags: ['agreements.agreementFile'],
    summary: 'Get localizations from agreements',
    description:
      'The localized version of the terms of use agreement files attached to the agreement.',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      'agreementFileLocalization-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['*', 'versions'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId = os
  .route({
    method: 'DELETE',
    path: '/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}',
    tags: ['agreements.agreementFile'],
    summary: 'Delete navigation property localizations for agreements',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'agreement-id': z.string(), 'agreementFileLocalization-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId = os
  .route({
    method: 'PATCH',
    path: '/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}',
    tags: ['agreements.agreementFile'],
    summary: 'Update the navigation property localizations in agreements',
  })
  .input(z.object({ 'agreement-id': z.string(), 'agreementFileLocalization-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}/versions',
    tags: ['agreements.agreementFile'],
    summary: 'Get versions from agreements',
    description:
      'Read-only. Customized versions of the terms of use agreement in the Azure AD tenant.',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      'agreementFileLocalization-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions = os
  .route({
    method: 'POST',
    path: '/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}/versions',
    tags: ['agreements.agreementFile'],
    summary: 'Create new navigation property to versions for agreements',
    successStatus: 201,
  })
  .input(z.object({ 'agreement-id': z.string(), 'agreementFileLocalization-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsCount = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}/versions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      'agreementFileLocalization-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId =
  os
    .route({
      method: 'GET',
      path: '/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}/versions/{agreementFileVersion-id}',
      tags: ['agreements.agreementFile'],
      summary: 'Get versions from agreements',
      description:
        'Read-only. Customized versions of the terms of use agreement in the Azure AD tenant.',
    })
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        'agreementFileVersion-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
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
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId =
  os
    .route({
      method: 'DELETE',
      path: '/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}/versions/{agreementFileVersion-id}',
      tags: ['agreements.agreementFile'],
      summary: 'Delete navigation property versions for agreements',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        'agreementFileVersion-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId =
  os
    .route({
      method: 'PATCH',
      path: '/agreements/{agreement-id}/file/localizations/{agreementFileLocalization-id}/versions/{agreementFileVersion-id}',
      tags: ['agreements.agreementFile'],
      summary: 'Update the navigation property versions in agreements',
    })
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        'agreementFileVersion-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdFiles = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}/files',
    tags: ['agreements.agreementFileLocalization'],
    summary: 'Get files from agreements',
    description:
      'PDFs linked to this agreement. This property is in the process of being deprecated. Use the  file property instead. Supports $expand.',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['*', 'versions'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgreementsAgreementIdFiles = os
  .route({
    method: 'POST',
    path: '/agreements/{agreement-id}/files',
    tags: ['agreements.agreementFileLocalization'],
    summary: 'Create agreementFileLocalization',
    description: 'Create a new localized agreement file.',
    successStatus: 201,
  })
  .input(z.object({ 'agreement-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdFilesCount = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}/files/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdFilesAgreementFileLocalizationId = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}/files/{agreementFileLocalization-id}',
    tags: ['agreements.agreementFileLocalization'],
    summary: 'Get files from agreements',
    description:
      'PDFs linked to this agreement. This property is in the process of being deprecated. Use the  file property instead. Supports $expand.',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      'agreementFileLocalization-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['*', 'versions'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAgreementsAgreementIdFilesAgreementFileLocalizationId = os
  .route({
    method: 'DELETE',
    path: '/agreements/{agreement-id}/files/{agreementFileLocalization-id}',
    tags: ['agreements.agreementFileLocalization'],
    summary: 'Delete navigation property files for agreements',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'agreement-id': z.string(), 'agreementFileLocalization-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgreementsAgreementIdFilesAgreementFileLocalizationId = os
  .route({
    method: 'PATCH',
    path: '/agreements/{agreement-id}/files/{agreementFileLocalization-id}',
    tags: ['agreements.agreementFileLocalization'],
    summary: 'Update the navigation property files in agreements',
  })
  .input(z.object({ 'agreement-id': z.string(), 'agreementFileLocalization-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}/files/{agreementFileLocalization-id}/versions',
    tags: ['agreements.agreementFileLocalization'],
    summary: 'Get versions from agreements',
    description:
      'Read-only. Customized versions of the terms of use agreement in the Azure AD tenant.',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      'agreementFileLocalization-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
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
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions = os
  .route({
    method: 'POST',
    path: '/agreements/{agreement-id}/files/{agreementFileLocalization-id}/versions',
    tags: ['agreements.agreementFileLocalization'],
    summary: 'Create new navigation property to versions for agreements',
    successStatus: 201,
  })
  .input(z.object({ 'agreement-id': z.string(), 'agreementFileLocalization-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsCount = os
  .route({
    method: 'GET',
    path: '/agreements/{agreement-id}/files/{agreementFileLocalization-id}/versions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'agreement-id': z.string(),
      'agreementFileLocalization-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId =
  os
    .route({
      method: 'GET',
      path: '/agreements/{agreement-id}/files/{agreementFileLocalization-id}/versions/{agreementFileVersion-id}',
      tags: ['agreements.agreementFileLocalization'],
      summary: 'Get versions from agreements',
      description:
        'Read-only. Customized versions of the terms of use agreement in the Azure AD tenant.',
    })
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        'agreementFileVersion-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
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
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId =
  os
    .route({
      method: 'DELETE',
      path: '/agreements/{agreement-id}/files/{agreementFileLocalization-id}/versions/{agreementFileVersion-id}',
      tags: ['agreements.agreementFileLocalization'],
      summary: 'Delete navigation property versions for agreements',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        'agreementFileVersion-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId =
  os
    .route({
      method: 'PATCH',
      path: '/agreements/{agreement-id}/files/{agreementFileLocalization-id}/versions/{agreementFileVersion-id}',
      tags: ['agreements.agreementFileLocalization'],
      summary: 'Update the navigation property versions in agreements',
    })
    .input(
      z.object({
        'agreement-id': z.string(),
        'agreementFileLocalization-id': z.string(),
        'agreementFileVersion-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })
