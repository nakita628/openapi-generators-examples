import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphDataPolicyOperationSchema } from '../components'

export const getDataPolicyOperations = os
  .route({
    method: 'GET',
    path: '/dataPolicyOperations',
    tags: ['dataPolicyOperations.dataPolicyOperation'],
    summary: 'Get dataPolicyOperation',
    description: 'Retrieve the properties of a **dataPolicyOperation** object.',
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
              'completedDateTime',
              'completedDateTime desc',
              'progress',
              'progress desc',
              'status',
              'status desc',
              'storageLocation',
              'storageLocation desc',
              'submittedDateTime',
              'submittedDateTime desc',
              'userId',
              'userId desc',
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
              'completedDateTime',
              'progress',
              'status',
              'storageLocation',
              'submittedDateTime',
              'userId',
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
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataPolicyOperations = os
  .route({
    method: 'POST',
    path: '/dataPolicyOperations',
    tags: ['dataPolicyOperations.dataPolicyOperation'],
    summary: 'Add new entity to dataPolicyOperations',
    successStatus: 201,
  })
  .input(MicrosoftGraphDataPolicyOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataPolicyOperationsCount = os
  .route({
    method: 'GET',
    path: '/dataPolicyOperations/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataPolicyOperationsDataPolicyOperationId = os
  .route({
    method: 'GET',
    path: '/dataPolicyOperations/{dataPolicyOperation-id}',
    tags: ['dataPolicyOperations.dataPolicyOperation'],
    summary: 'Get dataPolicyOperation',
    description: 'Retrieve the properties of a **dataPolicyOperation** object.',
  })
  .input(
    v.object({
      'dataPolicyOperation-id': v.string(),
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
              'completedDateTime',
              'progress',
              'status',
              'storageLocation',
              'submittedDateTime',
              'userId',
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
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataPolicyOperationsDataPolicyOperationId = os
  .route({
    method: 'DELETE',
    path: '/dataPolicyOperations/{dataPolicyOperation-id}',
    tags: ['dataPolicyOperations.dataPolicyOperation'],
    summary: 'Delete entity from dataPolicyOperations',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'dataPolicyOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDataPolicyOperationsDataPolicyOperationId = os
  .route({
    method: 'PATCH',
    path: '/dataPolicyOperations/{dataPolicyOperation-id}',
    tags: ['dataPolicyOperations.dataPolicyOperation'],
    summary: 'Update entity in dataPolicyOperations',
  })
  .input(v.object({ 'dataPolicyOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
