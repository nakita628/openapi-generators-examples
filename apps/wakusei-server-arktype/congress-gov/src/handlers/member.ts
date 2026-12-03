import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'fromDateTime?': type('string'),
      'toDateTime?': type('string'),
      'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ bioguideId: type('string'), 'format?': type("'xml' | 'json'") }))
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
    type({
      bioguideId: type('string'),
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
    type({
      bioguideId: type('string'),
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
      'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      stateCode: type('string'),
      'format?': type("'xml' | 'json'"),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      stateCode: type('string'),
      district: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'xml' | 'json'"),
      'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      stateCode: type('string'),
      district: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      'format?': type("'xml' | 'json'"),
      'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(MembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
