import { os } from '@orpc/server'
import * as z from 'zod'
import { MemberSchema, MemberSponsoredLegislationSchema, MembersSchema } from '../components'

export const getMember = os
  .route({
    method: 'GET',
    path: '/member',
    tags: ['member'],
    summary: 'Returns a list of congressional members.',
    description: 'Returns a list of congressional members.',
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
      fromDateTime: z.string().exactOptional(),
      toDateTime: z.string().exactOptional(),
      currentMember: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(MembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMemberBioguideId = os
  .route({
    method: 'GET',
    path: '/member/{bioguideId}',
    tags: ['member'],
    summary: 'Returns detailed information for a specified congressional member.',
    description: 'Returns detailed information for a specified congressional member.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      bioguideId: z.string(),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
    }),
  )
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMemberBioguideIdSponsoredLegislation = os
  .route({
    method: 'GET',
    path: '/member/{bioguideId}/sponsored-legislation',
    tags: ['member'],
    summary: 'Returns the list of legislation sponsored by a specified congressional member.',
    description: 'Returns the list of legislation sponsored by a specified congressional member.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      bioguideId: z.string(),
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
  .output(MemberSponsoredLegislationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMemberBioguideIdCosponsoredLegislation = os
  .route({
    method: 'GET',
    path: '/member/{bioguideId}/cosponsored-legislation',
    tags: ['member'],
    summary: 'Returns the list of legislation cosponsored by a specified congressional member.',
    description: 'Returns the list of legislation cosponsored by a specified congressional member.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      bioguideId: z.string(),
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
  .output(MemberSponsoredLegislationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMemberCongressCongress = os
  .route({
    method: 'GET',
    path: '/member/congress/{congress}',
    tags: ['member'],
    summary: 'Returns the list of members specified by Congress.',
    description: 'Returns the list of members specified by Congress.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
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
      currentMember: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(MembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMemberStateCode = os
  .route({
    method: 'GET',
    path: '/member/{stateCode}',
    tags: ['member'],
    summary: 'Returns a list of members filtered by state.',
    description: 'Returns a list of members filtered by state.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      stateCode: z.string(),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      currentMember: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(MembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMemberStateCodeDistrict = os
  .route({
    method: 'GET',
    path: '/member/{stateCode}/{district}',
    tags: ['member'],
    summary: 'Returns a list of members filtered by state and district.',
    description: 'Returns a list of members filtered by state and district.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      stateCode: z.string(),
      district: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      currentMember: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(MembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMemberCongressCongressStateCodeDistrict = os
  .route({
    method: 'GET',
    path: '/member/congress/{congress}/{stateCode}/{district}',
    tags: ['member'],
    summary: 'Returns a list of members filtered by congress, state and district.',
    description: 'Returns a list of members filtered by congress, state and district.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      stateCode: z.string(),
      district: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      currentMember: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(MembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
