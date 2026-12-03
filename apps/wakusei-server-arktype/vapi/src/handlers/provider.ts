import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProviderResourcePaginatedResponseSchema, ProviderResourceSchema } from '../components'

export const getProviderProviderResourceName = os
  .route({
    method: 'GET',
    path: '/provider/{provider}/{resourceName}',
    tags: ['Provider Resources'],
    summary: 'List Provider Resources',
    successDescription: 'List of provider resources',
  })
  .input(
    type({
      provider: type("'cartesia' | '11labs'"),
      resourceName: type("'pronunciation-dictionary'"),
      'id?': type('string'),
      'resourceId?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'sortOrder?': type("'ASC' | 'DESC'"),
      'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1000'),
      'createdAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(ProviderResourcePaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProviderProviderResourceName = os
  .route({
    method: 'POST',
    path: '/provider/{provider}/{resourceName}',
    tags: ['Provider Resources'],
    summary: 'Create Provider Resource',
    successStatus: 201,
    successDescription: 'Successfully created provider resource',
  })
  .input(
    type({
      provider: type("'cartesia' | '11labs'"),
      resourceName: type("'pronunciation-dictionary'"),
    }),
  )
  .output(ProviderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProviderProviderResourceNameId = os
  .route({
    method: 'GET',
    path: '/provider/{provider}/{resourceName}/{id}',
    tags: ['Provider Resources'],
    summary: 'Get Provider Resource',
    successDescription: 'Successfully retrieved provider resource',
  })
  .input(
    type({
      provider: type("'cartesia' | '11labs'"),
      resourceName: type("'pronunciation-dictionary'"),
      id: type('string.uuid'),
    }),
  )
  .output(ProviderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProviderProviderResourceNameId = os
  .route({
    method: 'DELETE',
    path: '/provider/{provider}/{resourceName}/{id}',
    tags: ['Provider Resources'],
    summary: 'Delete Provider Resource',
  })
  .input(
    type({
      provider: type("'cartesia' | '11labs'"),
      resourceName: type("'pronunciation-dictionary'"),
      id: type('string.uuid'),
    }),
  )
  .output(ProviderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProviderProviderResourceNameId = os
  .route({
    method: 'PATCH',
    path: '/provider/{provider}/{resourceName}/{id}',
    tags: ['Provider Resources'],
    summary: 'Update Provider Resource',
  })
  .input(
    type({
      provider: type("'cartesia' | '11labs'"),
      resourceName: type("'pronunciation-dictionary'"),
      id: type('string.uuid'),
    }),
  )
  .output(ProviderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
