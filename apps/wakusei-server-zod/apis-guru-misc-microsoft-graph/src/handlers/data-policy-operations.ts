import { os } from '@orpc/server'
import * as z from 'zod'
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
                  'completedDateTime',
                  'progress',
                  'status',
                  'storageLocation',
                  'submittedDateTime',
                  'userId',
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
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
    z.object({
      'dataPolicyOperation-id': z.string(),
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
                  'completedDateTime',
                  'progress',
                  'status',
                  'storageLocation',
                  'submittedDateTime',
                  'userId',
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

export const deleteDataPolicyOperationsDataPolicyOperationId = os
  .route({
    method: 'DELETE',
    path: '/dataPolicyOperations/{dataPolicyOperation-id}',
    tags: ['dataPolicyOperations.dataPolicyOperation'],
    summary: 'Delete entity from dataPolicyOperations',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'dataPolicyOperation-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDataPolicyOperationsDataPolicyOperationId = os
  .route({
    method: 'PATCH',
    path: '/dataPolicyOperations/{dataPolicyOperation-id}',
    tags: ['dataPolicyOperations.dataPolicyOperation'],
    summary: 'Update entity in dataPolicyOperations',
  })
  .input(z.object({ 'dataPolicyOperation-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
