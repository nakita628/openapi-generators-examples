import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['bitlocker', 'threatAssessmentRequests'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'bitlocker', 'threatAssessmentRequests'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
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
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'recoveryKeys'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'recoveryKeys'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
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
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'createdDateTime', 'deviceId', 'key', 'volumeType'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInformationProtectionBitlockerRecoveryKeysCount = os
  .route({
    method: 'GET',
    path: '/informationProtection/bitlocker/recoveryKeys/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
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
    v.object({
      'bitlockerRecoveryKey-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'createdDateTime', 'deviceId', 'key', 'volumeType'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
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
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'results'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId = os
  .route({
    method: 'GET',
    path: '/informationProtection/threatAssessmentRequests/{threatAssessmentRequest-id}',
    tags: ['informationProtection.threatAssessmentRequest'],
    summary: 'Get threatAssessmentRequests from informationProtection',
  })
  .input(
    v.object({
      'threatAssessmentRequest-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'results'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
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
  .input(v.object({ 'threatAssessmentRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId = os
  .route({
    method: 'PATCH',
    path: '/informationProtection/threatAssessmentRequests/{threatAssessmentRequest-id}',
    tags: ['informationProtection.threatAssessmentRequest'],
    summary: 'Update the navigation property threatAssessmentRequests in informationProtection',
  })
  .input(v.object({ 'threatAssessmentRequest-id': v.string() }))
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
    v.object({
      'threatAssessmentRequest-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'message',
              'message desc',
              'resultType',
              'resultType desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'createdDateTime', 'message', 'resultType'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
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
  .input(v.object({ 'threatAssessmentRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsCount =
  os
    .route({
      method: 'GET',
      path: '/informationProtection/threatAssessmentRequests/{threatAssessmentRequest-id}/results/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'threatAssessmentRequest-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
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
      v.object({
        'threatAssessmentRequest-id': v.string(),
        'threatAssessmentResult-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'createdDateTime', 'message', 'resultType'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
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
      v.object({
        'threatAssessmentRequest-id': v.string(),
        'threatAssessmentResult-id': v.string(),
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
      v.object({
        'threatAssessmentRequest-id': v.string(),
        'threatAssessmentResult-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })
