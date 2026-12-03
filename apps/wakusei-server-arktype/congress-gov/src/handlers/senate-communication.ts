import { os } from '@orpc/server'
import { type } from 'arktype'
import { SenateCommunicationTypeNumberSchema, SenateCommunicationsSchema } from '../components'

export const getSenateCommunication = os
  .route({
    method: 'GET',
    path: '/senate-communication',
    tags: ['senate-communication'],
    summary: 'Returns a list of Senate communications.',
    description: 'Returns a list of Senate communications.',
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
  .output(SenateCommunicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSenateCommunicationCongress = os
  .route({
    method: 'GET',
    path: '/senate-communication/{congress}',
    tags: ['senate-communication'],
    summary: 'Returns a list of Senate communications filtered by the specified congress.',
    description: 'Returns a list of Senate communications filtered by the specified congress.',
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
  .output(SenateCommunicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSenateCommunicationCongressCommunicationType = os
  .route({
    method: 'GET',
    path: '/senate-communication/{congress}/{communicationType}',
    tags: ['senate-communication'],
    summary:
      'Returns a list of Senate communications filtered by the specified congress and communication type..',
    description:
      'Returns a list of Senate communications filtered by the specified congress and communication type.',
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
      communicationType: type("'ec' | 'pm' | 'pom'"),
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
  .output(SenateCommunicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSenateCommunicationCongressCommunicationTypeCommunicationNumber = os
  .route({
    method: 'GET',
    path: '/senate-communication/{congress}/{communicationType}/{communicationNumber}',
    tags: ['senate-communication'],
    summary:
      'Returns a list of Senate communications filtered by the specified congress and communication type..',
    description:
      'Returns a list of Senate communications filtered by the specified congress and communication type.',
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
      communicationType: type("'ec' | 'pm' | 'pom'"),
      communicationNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'xml' | 'json'"),
    }),
  )
  .output(SenateCommunicationTypeNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
