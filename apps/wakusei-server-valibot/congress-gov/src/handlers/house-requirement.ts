import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      requirementNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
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
    v.object({
      requirementNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(MatchCommunications2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
