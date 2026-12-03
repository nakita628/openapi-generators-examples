import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  GenerateOptionsSchema,
  PartialSkinInfoSchema,
  SkinInfoSchema,
  UserValidationSchema,
} from './components'

export const contract = {
  postGenerateUpload: oc
    .route({
      method: 'POST',
      path: '/generate/upload',
      tags: ['generate'],
      successDescription: 'Successfully generated skin info',
    })
    .output(
      type(SkinInfoSchema).and(type({ 'duplicate?': 'boolean', 'nextRequest?': 'number.integer' })),
    ),
  postGenerateUrl: oc
    .route({
      method: 'POST',
      path: '/generate/url',
      tags: ['generate'],
      successDescription: 'Successfully generated skin info',
    })
    .input(type(GenerateOptionsSchema).and(type({ 'url?': 'string' })))
    .output(
      type(SkinInfoSchema).and(type({ 'duplicate?': 'boolean', 'nextRequest?': 'number.integer' })),
    ),
  postGenerateUser: oc
    .route({
      method: 'POST',
      path: '/generate/user',
      tags: ['generate'],
      successDescription: 'Successfully generated skin info',
    })
    .input(
      type(GenerateOptionsSchema).and(
        type({
          'uuid?': type('string')
            .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
            .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        }),
      ),
    )
    .output(
      type(SkinInfoSchema).and(type({ 'duplicate?': 'boolean', 'nextRequest?': 'number.integer' })),
    ),
  getGetDelay: oc
    .route({
      method: 'GET',
      path: '/get/delay',
      tags: ['get'],
      successDescription: 'Delay info for the requesting client',
    })
    .output(
      type({
        'delay?': 'number.integer',
        'next?': 'number.integer',
        'nextRelative?': 'number.integer',
      }),
    ),
  getGetIdId: oc
    .route({
      method: 'GET',
      path: '/get/id/{id}',
      tags: ['get'],
      description: 'Deprecated. Use /get/uuid instead.',
      successDescription: 'Skin Info',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(SkinInfoSchema),
  getGetListPage: oc
    .route({
      method: 'GET',
      path: '/get/list/{page}',
      tags: ['get'],
      successDescription: 'Skin Info List',
    })
    .input(
      type({
        page: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'filter?': 'string',
        page: type({
          'amount?': 'number.integer',
          'index?': 'number.integer',
          'total?': 'number.integer',
        }),
        skins: type(PartialSkinInfoSchema).array(),
      }),
    ),
  getGetUuidUuid: oc
    .route({
      method: 'GET',
      path: '/get/uuid/{uuid}',
      tags: ['get'],
      successDescription: 'Skin Info',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(SkinInfoSchema),
  getValidateNameName: oc
    .route({
      method: 'GET',
      path: '/validate/name/{name}',
      tags: ['util'],
      successDescription: 'Validation info about the requested user',
    })
    .input(type({ name: type('string') }))
    .output(UserValidationSchema),
  getValidateUuidUuid: oc
    .route({
      method: 'GET',
      path: '/validate/uuid/{uuid}',
      tags: ['util'],
      successDescription: 'Validation info about the requested user',
    })
    .input(type({ uuid: type('string') }))
    .output(UserValidationSchema),
}
