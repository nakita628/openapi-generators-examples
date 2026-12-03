import { os } from '@orpc/server'
import * as v from 'valibot'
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
      fromDateTime: v.optional(v.string()),
      toDateTime: v.optional(v.string()),
      currentMember: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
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
    v.object({
      bioguideId: v.string(),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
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
    v.object({
      bioguideId: v.string(),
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
    v.object({
      bioguideId: v.string(),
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
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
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
      currentMember: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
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
    v.object({
      stateCode: v.string(),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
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
      currentMember: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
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
    v.object({
      stateCode: v.string(),
      district: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      currentMember: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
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
    v.object({
      stateCode: v.string(),
      district: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      currentMember: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(MembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
