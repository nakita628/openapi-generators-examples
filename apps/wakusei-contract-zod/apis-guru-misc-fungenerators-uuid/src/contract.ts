import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getUuid: oc
    .route({
      method: 'GET',
      path: '/uuid',
      tags: ['UUID Generation'],
      description: 'Generate a random UUID (v4).',
      successDescription: '200  response',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  postUuid: oc
    .route({
      method: 'POST',
      path: '/uuid',
      tags: ['UUID Parsing'],
      description: 'Parse a UUID string and return its version and check whether it is valid.',
      successDescription: '200  response',
    })
    .input(z.object({ uuidstr: z.string() })),
  getUuidVersionVersion: oc
    .route({
      method: 'GET',
      path: '/uuid/version/{version}',
      tags: ['UUID Generation'],
      description: 'Generate a random UUID (v4).',
      successDescription: '200  response',
    })
    .input(
      z.object({
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z.string().exactOptional(),
        text: z.string().exactOptional(),
      }),
    ),
}
