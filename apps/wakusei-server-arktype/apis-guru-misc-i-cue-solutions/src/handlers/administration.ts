import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EntityResponseSchema,
  JsonForecastResponseSchema,
  MethodDtoSchema,
  NewEntityRequestSchema,
  NewModelRequestSchema,
  NewTokenRequestSchema,
  NewUserRequestSchema,
  ToggleRequestSchema,
  ToggleUserRequestSchema,
} from '../components'

export const getAdministrationEntity = os
  .route({
    method: 'GET',
    path: '/administration/entity',
    tags: ['Administration'],
    summary: 'Get all organizations',
    description: 'This is an iCUE only endpoint or Enterprise feature.',
    successDescription: 'Success',
  })
  .output(type(EntityResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdministrationEntity = os
  .route({
    method: 'POST',
    path: '/administration/entity',
    tags: ['Administration'],
    summary: 'Create organization',
    description: 'This is an iCUE only endpoint or Enterprise feature.',
    successDescription: 'Success',
  })
  .input(NewEntityRequestSchema)
  .output(type('string.uuid'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdministrationEntity = os
  .route({
    method: 'PUT',
    path: '/administration/entity',
    tags: ['Administration'],
    summary: 'Pause organization',
    description: 'This is an iCUE only endpoint or Enterprise feature.',
    successDescription: 'Success',
  })
  .input(ToggleRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdministrationEntityId = os
  .route({
    method: 'DELETE',
    path: '/administration/entity/{id}',
    tags: ['Administration'],
    summary: 'Delete organization',
    description: 'This is an iCUE only endpoint or Enterprise feature.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdministrationFileToJson = os
  .route({
    method: 'POST',
    path: '/administration/file-to-json',
    tags: ['Administration'],
    summary: 'Transform data file to JSON format',
    description: 'Transform data file to JSON format',
    successDescription: 'Success',
  })
  .output(JsonForecastResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdministrationModel = os
  .route({
    method: 'GET',
    path: '/administration/model',
    tags: ['Administration'],
    summary: 'Get all common Models',
    description: 'Returns models that are common for all Organizations',
    successDescription: 'Success',
  })
  .output(type(MethodDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdministrationModel = os
  .route({
    method: 'POST',
    path: '/administration/model',
    tags: ['Administration'],
    summary: 'Register new forecasting model',
    description: 'Register new forecasting model for all organziations',
    successDescription: 'Success',
  })
  .input(NewModelRequestSchema)
  .output(MethodDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdministrationModelEntityId = os
  .route({
    method: 'GET',
    path: '/administration/model/{entityId}',
    tags: ['Administration'],
    summary: 'Get Models for Organization',
    description: 'Returns models registered for Organization',
    successDescription: 'Success',
  })
  .input(
    type({
      entityId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(MethodDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdministrationModelEntityId = os
  .route({
    method: 'POST',
    path: '/administration/model/{entityId}',
    tags: ['Administration'],
    summary: 'Register new forecasting model',
    description: 'Register new forecasting model for single organziation',
    successDescription: 'Success',
  })
  .input(
    type({
      entityId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'key?': type('string | null'),
      'name?': type('string | null'),
    }),
  )
  .output(MethodDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdministrationPlanningLevelLock = os
  .route({
    method: 'POST',
    path: '/administration/planning-level/lock',
    tags: ['Administration'],
    summary: 'Lock planning level',
    description: 'Lock planning level against modification. This is an Enterprise feature.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdministrationPlanningLevelEntityIdId = os
  .route({
    method: 'DELETE',
    path: '/administration/planning-level/{entityId}/{id}',
    tags: ['Administration'],
    summary: 'Delete planning level',
    description: 'Delete planning level. This is an Enterprise feature.',
    successDescription: 'Success',
  })
  .input(
    type({
      entityId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdministrationToken = os
  .route({
    method: 'POST',
    path: '/administration/token',
    tags: ['Administration'],
    summary: 'Issue a token',
    description: 'This is an iCUE only endpoint.',
    successDescription: 'Success',
  })
  .input(NewTokenRequestSchema)
  .output(type('string.uuid'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdministrationUser = os
  .route({
    method: 'POST',
    path: '/administration/user',
    tags: ['Administration'],
    summary: 'Create user',
    description:
      'Create new user for entity/organization. This can be done by entity administrator.',
    successDescription: 'Success',
  })
  .input(NewUserRequestSchema)
  .output(type('string.uuid'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdministrationUser = os
  .route({
    method: 'PUT',
    path: '/administration/user',
    tags: ['Administration'],
    summary: 'Update user',
    description: 'Update user',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdministrationUserLock = os
  .route({
    method: 'PUT',
    path: '/administration/user/lock',
    tags: ['Administration'],
    summary: 'Lock user',
    description: "After lock user won't be able to use iCUE API endpoints.",
    successDescription: 'Success',
  })
  .input(ToggleUserRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdministrationUserEntityId = os
  .route({
    method: 'GET',
    path: '/administration/user/{entityId}',
    tags: ['Administration'],
    summary: 'Get all users',
    description: 'Get all users',
    successDescription: 'Success',
  })
  .input(
    type({
      entityId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdministrationUserEntityIdId = os
  .route({
    method: 'DELETE',
    path: '/administration/user/{entityId}/{id}',
    tags: ['Administration'],
    summary: 'Delete user',
    description: 'Delete user',
    successDescription: 'Success',
  })
  .input(
    type({
      entityId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
