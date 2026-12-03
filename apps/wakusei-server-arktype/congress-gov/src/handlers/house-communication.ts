import { os } from '@orpc/server'
import { type } from 'arktype'
import { HouseCommunicationTypeNumberSchema, HouseCommunicationsSchema } from '../components'

export const getHouseCommunication = os
  .route({
    method: 'GET',
    path: '/house-communication',
    tags: ['house-communication'],
    summary: 'Returns a list of House communications.',
    description: 'Returns a list of House communications.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(HouseCommunicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseCommunicationCongress = os
  .route({
    method: 'GET',
    path: '/house-communication/{congress}',
    tags: ['house-communication'],
    summary: 'Returns a list of House communications filtered by the specified congress.',
    description: 'Returns a list of House communications filtered by the specified congress.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(HouseCommunicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseCommunicationCongressCommunicationType = os
  .route({
    method: 'GET',
    path: '/house-communication/{congress}/{communicationType}',
    tags: ['house-communication'],
    summary:
      'Returns a list of House communications filtered by the specified congress and communication type..',
    description:
      'Returns a list of House communications filtered by the specified congress and communication type.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      communicationType: type("'ec' | 'ml' | 'pm' | 'pt'"),
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(HouseCommunicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseCommunicationCongressCommunicationTypeCommunicationNumber = os
  .route({
    method: 'GET',
    path: '/house-communication/{congress}/{communicationType}/{communicationNumber}',
    tags: ['house-communication'],
    summary:
      'Returns a list of House communications filtered by the specified congress and communication type..',
    description:
      'Returns a list of House communications filtered by the specified congress and communication type.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      communicationType: type("'ec' | 'ml' | 'pm' | 'pt'"),
      communicationNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'xml' | 'json'"),
    }),
  )
  .output(HouseCommunicationTypeNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
