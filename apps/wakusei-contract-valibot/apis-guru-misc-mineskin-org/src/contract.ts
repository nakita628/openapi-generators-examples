import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.intersect([
        SkinInfoSchema,
        v.partial(
          v.object({ duplicate: v.boolean(), nextRequest: v.pipe(v.number(), v.integer()) }),
        ),
      ]),
    ),
  postGenerateUrl: oc
    .route({
      method: 'POST',
      path: '/generate/url',
      tags: ['generate'],
      successDescription: 'Successfully generated skin info',
    })
    .input(v.intersect([GenerateOptionsSchema, v.partial(v.object({ url: v.string() }))]))
    .output(
      v.intersect([
        SkinInfoSchema,
        v.partial(
          v.object({ duplicate: v.boolean(), nextRequest: v.pipe(v.number(), v.integer()) }),
        ),
      ]),
    ),
  postGenerateUser: oc
    .route({
      method: 'POST',
      path: '/generate/user',
      tags: ['generate'],
      successDescription: 'Successfully generated skin info',
    })
    .input(
      v.intersect([
        GenerateOptionsSchema,
        v.partial(v.object({ uuid: v.pipe(v.string(), v.minCodePoints(32), v.maxCodePoints(36)) })),
      ]),
    )
    .output(
      v.intersect([
        SkinInfoSchema,
        v.partial(
          v.object({ duplicate: v.boolean(), nextRequest: v.pipe(v.number(), v.integer()) }),
        ),
      ]),
    ),
  getGetDelay: oc
    .route({
      method: 'GET',
      path: '/get/delay',
      tags: ['get'],
      successDescription: 'Delay info for the requesting client',
    })
    .output(
      v.partial(
        v.object({
          delay: v.pipe(v.number(), v.integer()),
          next: v.pipe(v.number(), v.integer()),
          nextRelative: v.pipe(v.number(), v.integer()),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
      v.object({
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    )
    .output(
      v.object({
        filter: v.optional(v.string()),
        page: v.partial(
          v.object({
            amount: v.pipe(v.number(), v.integer()),
            index: v.pipe(v.number(), v.integer()),
            total: v.pipe(v.number(), v.integer()),
          }),
        ),
        skins: v.array(PartialSkinInfoSchema),
      }),
    ),
  getGetUuidUuid: oc
    .route({
      method: 'GET',
      path: '/get/uuid/{uuid}',
      tags: ['get'],
      successDescription: 'Skin Info',
    })
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SkinInfoSchema),
  getValidateNameName: oc
    .route({
      method: 'GET',
      path: '/validate/name/{name}',
      tags: ['util'],
      successDescription: 'Validation info about the requested user',
    })
    .input(v.object({ name: v.string() }))
    .output(UserValidationSchema),
  getValidateUuidUuid: oc
    .route({
      method: 'GET',
      path: '/validate/uuid/{uuid}',
      tags: ['util'],
      successDescription: 'Validation info about the requested user',
    })
    .input(v.object({ uuid: v.string() }))
    .output(UserValidationSchema),
}
