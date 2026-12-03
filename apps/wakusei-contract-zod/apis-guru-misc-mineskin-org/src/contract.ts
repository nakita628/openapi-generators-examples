import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.intersection(
        SkinInfoSchema,
        z.object({ duplicate: z.boolean().exactOptional(), nextRequest: z.int().exactOptional() }),
      ),
    ),
  postGenerateUrl: oc
    .route({
      method: 'POST',
      path: '/generate/url',
      tags: ['generate'],
      successDescription: 'Successfully generated skin info',
    })
    .input(z.intersection(GenerateOptionsSchema, z.object({ url: z.string().exactOptional() })))
    .output(
      z.intersection(
        SkinInfoSchema,
        z.object({ duplicate: z.boolean().exactOptional(), nextRequest: z.int().exactOptional() }),
      ),
    ),
  postGenerateUser: oc
    .route({
      method: 'POST',
      path: '/generate/user',
      tags: ['generate'],
      successDescription: 'Successfully generated skin info',
    })
    .input(
      z.intersection(
        GenerateOptionsSchema,
        z.object({ uuid: z.string().min(32).max(36).exactOptional() }),
      ),
    )
    .output(
      z.intersection(
        SkinInfoSchema,
        z.object({ duplicate: z.boolean().exactOptional(), nextRequest: z.int().exactOptional() }),
      ),
    ),
  getGetDelay: oc
    .route({
      method: 'GET',
      path: '/get/delay',
      tags: ['get'],
      successDescription: 'Delay info for the requesting client',
    })
    .output(
      z.object({
        delay: z.int().exactOptional(),
        next: z.int().exactOptional(),
        nextRelative: z.int().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
      z.object({
        page: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(
      z.object({
        filter: z.string().exactOptional(),
        page: z.object({
          amount: z.int().exactOptional(),
          index: z.int().exactOptional(),
          total: z.int().exactOptional(),
        }),
        skins: z.array(PartialSkinInfoSchema),
      }),
    ),
  getGetUuidUuid: oc
    .route({
      method: 'GET',
      path: '/get/uuid/{uuid}',
      tags: ['get'],
      successDescription: 'Skin Info',
    })
    .input(z.object({ uuid: z.uuid() }))
    .output(SkinInfoSchema),
  getValidateNameName: oc
    .route({
      method: 'GET',
      path: '/validate/name/{name}',
      tags: ['util'],
      successDescription: 'Validation info about the requested user',
    })
    .input(z.object({ name: z.string() }))
    .output(UserValidationSchema),
  getValidateUuidUuid: oc
    .route({
      method: 'GET',
      path: '/validate/uuid/{uuid}',
      tags: ['util'],
      successDescription: 'Validation info about the requested user',
    })
    .input(z.object({ uuid: z.string() }))
    .output(UserValidationSchema),
}
