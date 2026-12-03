import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        count: v.optional(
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
    ),
  postUuid: oc
    .route({
      method: 'POST',
      path: '/uuid',
      tags: ['UUID Parsing'],
      description: 'Parse a UUID string and return its version and check whether it is valid.',
      successDescription: '200  response',
    })
    .input(v.object({ uuidstr: v.string() })),
  getUuidVersionVersion: oc
    .route({
      method: 'GET',
      path: '/uuid/version/{version}',
      tags: ['UUID Generation'],
      description: 'Generate a random UUID (v4).',
      successDescription: '200  response',
    })
    .input(
      v.object({
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        type: v.optional(v.string()),
        text: v.optional(v.string()),
      }),
    ),
}
