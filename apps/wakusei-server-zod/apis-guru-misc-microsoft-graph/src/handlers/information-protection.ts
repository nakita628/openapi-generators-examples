import { os } from '@orpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphInformationProtectionSchema,
  MicrosoftGraphThreatAssessmentRequestSchema,
} from '../components'

export const getInformationProtection = os
  .route({
    method: 'GET',
    path: '/informationProtection',
    tags: ['informationProtection.informationProtection'],
    summary: 'Get informationProtection',
  })
  .input(
    z.object({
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
              .array(z.enum(['bitlocker', 'threatAssessmentRequests']))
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
              .array(z.enum(['*', 'bitlocker', 'threatAssessmentRequests']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInformationProtection = os
  .route({
    method: 'PATCH',
    path: '/informationProtection',
    tags: ['informationProtection.informationProtection'],
    summary: 'Update informationProtection',
  })
  .input(MicrosoftGraphInformationProtectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInformationProtectionBitlocker = os
  .route({
    method: 'GET',
    path: '/informationProtection/bitlocker',
    tags: ['informationProtection.bitlocker'],
    summary: 'Get bitlocker from informationProtection',
  })
  .input(
    z.object({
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
              .array(z.enum(['id', 'recoveryKeys']))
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
              .array(z.enum(['*', 'recoveryKeys']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInformationProtectionBitlockerRecoveryKeys = os
  .route({
    method: 'GET',
    path: '/informationProtection/bitlocker/recoveryKeys',
    tags: ['informationProtection.bitlocker'],
    summary: 'List recoveryKeys',
    description:
      'Get a list of the bitlockerRecoveryKey objects and their properties.  This operation does not return the **key** property. For information about how to read the **key** property, see Get bitlockerRecoveryKey.',
  })
  .input(
    z.object({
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
                  'deviceId',
                  'deviceId desc',
                  'key',
                  'key desc',
                  'volumeType',
                  'volumeType desc',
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
              .array(z.enum(['id', 'createdDateTime', 'deviceId', 'key', 'volumeType']))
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

export const getInformationProtectionBitlockerRecoveryKeysCount = os
  .route({
    method: 'GET',
    path: '/informationProtection/bitlocker/recoveryKeys/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInformationProtectionBitlockerRecoveryKeysBitlockerRecoveryKeyId = os
  .route({
    method: 'GET',
    path: '/informationProtection/bitlocker/recoveryKeys/{bitlockerRecoveryKey-id}',
    tags: ['informationProtection.bitlocker'],
    summary: 'Get recoveryKeys from informationProtection',
    description: 'The recovery keys associated with the bitlocker entity.',
  })
  .input(
    z.object({
      'bitlockerRecoveryKey-id': z.string(),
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
              .array(z.enum(['id', 'createdDateTime', 'deviceId', 'key', 'volumeType']))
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

export const getInformationProtectionThreatAssessmentRequests = os
  .route({
    method: 'GET',
    path: '/informationProtection/threatAssessmentRequests',
    tags: ['informationProtection.threatAssessmentRequest'],
    summary: 'List threatAssessmentRequests',
    description:
      'Retrieve a list of threatAssessmentRequest objects. A threat assessment request can be one of the following types:',
  })
  .input(
    z.object({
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
                  'category',
                  'category desc',
                  'contentType',
                  'contentType desc',
                  'createdBy',
                  'createdBy desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'expectedAssessment',
                  'expectedAssessment desc',
                  'requestSource',
                  'requestSource desc',
                  'status',
                  'status desc',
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
                  'category',
                  'contentType',
                  'createdBy',
                  'createdDateTime',
                  'expectedAssessment',
                  'requestSource',
                  'status',
                  'results',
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
            z.array(z.enum(['*', 'results'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInformationProtectionThreatAssessmentRequests = os
  .route({
    method: 'POST',
    path: '/informationProtection/threatAssessmentRequests',
    tags: ['informationProtection.threatAssessmentRequest'],
    summary: 'Create threatAssessmentRequest',
    description:
      'Create a new threat assessment request. A threat assessment request can be one of the following types:',
    successStatus: 201,
  })
  .input(MicrosoftGraphThreatAssessmentRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInformationProtectionThreatAssessmentRequestsCount = os
  .route({
    method: 'GET',
    path: '/informationProtection/threatAssessmentRequests/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId = os
  .route({
    method: 'GET',
    path: '/informationProtection/threatAssessmentRequests/{threatAssessmentRequest-id}',
    tags: ['informationProtection.threatAssessmentRequest'],
    summary: 'Get threatAssessmentRequests from informationProtection',
  })
  .input(
    z.object({
      'threatAssessmentRequest-id': z.string(),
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
                  'category',
                  'contentType',
                  'createdBy',
                  'createdDateTime',
                  'expectedAssessment',
                  'requestSource',
                  'status',
                  'results',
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
            z.array(z.enum(['*', 'results'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId = os
  .route({
    method: 'DELETE',
    path: '/informationProtection/threatAssessmentRequests/{threatAssessmentRequest-id}',
    tags: ['informationProtection.threatAssessmentRequest'],
    summary: 'Delete navigation property threatAssessmentRequests for informationProtection',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'threatAssessmentRequest-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId = os
  .route({
    method: 'PATCH',
    path: '/informationProtection/threatAssessmentRequests/{threatAssessmentRequest-id}',
    tags: ['informationProtection.threatAssessmentRequest'],
    summary: 'Update the navigation property threatAssessmentRequests in informationProtection',
  })
  .input(z.object({ 'threatAssessmentRequest-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResults = os
  .route({
    method: 'GET',
    path: '/informationProtection/threatAssessmentRequests/{threatAssessmentRequest-id}/results',
    tags: ['informationProtection.threatAssessmentRequest'],
    summary: 'Get results from informationProtection',
    description:
      'A collection of threat assessment results. Read-only. By default, a GET /threatAssessmentRequests/{id} does not return this property unless you apply $expand on it.',
  })
  .input(
    z.object({
      'threatAssessmentRequest-id': z.string(),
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
                  'message',
                  'message desc',
                  'resultType',
                  'resultType desc',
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
              .array(z.enum(['id', 'createdDateTime', 'message', 'resultType']))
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

export const postInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResults = os
  .route({
    method: 'POST',
    path: '/informationProtection/threatAssessmentRequests/{threatAssessmentRequest-id}/results',
    tags: ['informationProtection.threatAssessmentRequest'],
    summary: 'Create new navigation property to results for informationProtection',
    successStatus: 201,
  })
  .input(z.object({ 'threatAssessmentRequest-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsCount =
  os
    .route({
      method: 'GET',
      path: '/informationProtection/threatAssessmentRequests/{threatAssessmentRequest-id}/results/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'threatAssessmentRequest-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId =
  os
    .route({
      method: 'GET',
      path: '/informationProtection/threatAssessmentRequests/{threatAssessmentRequest-id}/results/{threatAssessmentResult-id}',
      tags: ['informationProtection.threatAssessmentRequest'],
      summary: 'Get results from informationProtection',
      description:
        'A collection of threat assessment results. Read-only. By default, a GET /threatAssessmentRequests/{id} does not return this property unless you apply $expand on it.',
    })
    .input(
      z.object({
        'threatAssessmentRequest-id': z.string(),
        'threatAssessmentResult-id': z.string(),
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
                .array(z.enum(['id', 'createdDateTime', 'message', 'resultType']))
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

export const deleteInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId =
  os
    .route({
      method: 'DELETE',
      path: '/informationProtection/threatAssessmentRequests/{threatAssessmentRequest-id}/results/{threatAssessmentResult-id}',
      tags: ['informationProtection.threatAssessmentRequest'],
      summary: 'Delete navigation property results for informationProtection',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'threatAssessmentRequest-id': z.string(),
        'threatAssessmentResult-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId =
  os
    .route({
      method: 'PATCH',
      path: '/informationProtection/threatAssessmentRequests/{threatAssessmentRequest-id}/results/{threatAssessmentResult-id}',
      tags: ['informationProtection.threatAssessmentRequest'],
      summary: 'Update the navigation property results in informationProtection',
    })
    .input(
      z.object({
        'threatAssessmentRequest-id': z.string(),
        'threatAssessmentResult-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })
