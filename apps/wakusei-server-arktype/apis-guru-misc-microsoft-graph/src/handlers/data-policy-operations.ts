import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'completedDateTime' | 'completedDateTime desc' | 'progress' | 'progress desc' | 'status' | 'status desc' | 'storageLocation' | 'storageLocation desc' | 'submittedDateTime' | 'submittedDateTime desc' | 'userId' | 'userId desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'completedDateTime' | 'progress' | 'status' | 'storageLocation' | 'submittedDateTime' | 'userId'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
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
    type({
      'dataPolicyOperation-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'completedDateTime' | 'progress' | 'status' | 'storageLocation' | 'submittedDateTime' | 'userId'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'dataPolicyOperation-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDataPolicyOperationsDataPolicyOperationId = os
  .route({
    method: 'PATCH',
    path: '/dataPolicyOperations/{dataPolicyOperation-id}',
    tags: ['dataPolicyOperations.dataPolicyOperation'],
    summary: 'Update entity in dataPolicyOperations',
  })
  .input(type({ 'dataPolicyOperation-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
