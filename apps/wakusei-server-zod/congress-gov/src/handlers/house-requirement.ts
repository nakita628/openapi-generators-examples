import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      requirementNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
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
    z.object({
      requirementNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(MatchCommunications2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
