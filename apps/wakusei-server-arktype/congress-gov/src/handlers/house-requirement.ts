import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  HouseRequirement2Schema,
  HouseRequirementsSchema,
  MatchCommunications2Schema,
} from '../components'

export const getHouseRequirement = os
  .route({
    method: 'GET',
    path: '/house-requirement',
    tags: ['house-requirement'],
    summary: 'Returns a list of House requirements.',
    description: 'Returns a list of House requirements.',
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
  .output(HouseRequirementsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseRequirementRequirementNumber = os
  .route({
    method: 'GET',
    path: '/house-requirement/{requirementNumber}',
    tags: ['house-requirement'],
    summary: 'Returns detailed information for a specified House requirement.',
    description: 'Returns detailed information for a specified House requirement.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      requirementNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'xml' | 'json'"),
    }),
  )
  .output(HouseRequirement2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseRequirementRequirementNumberMatchingCommunications = os
  .route({
    method: 'GET',
    path: '/house-requirement/{requirementNumber}/matching-communications',
    tags: ['house-requirement'],
    summary: 'Returns a list of matching communications to a House requirement.',
    description: 'Returns a list of matching communications to a House requirement.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      requirementNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .output(MatchCommunications2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
