import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getCookies: oc.route({
    method: 'GET',
    path: '/cookies',
    tags: ['Cookie'],
    summary: 'Standard (no style)',
    description:
      'Support and handling of cookie parameters without `style` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#parameter-object)\n\n> Please note that due to browser security restrictions surrounding cookies, cookies only will be sent if the API server URL is the same as where this guide is being served from.',
  }),
  getCookiesFormNonExploded: oc.route({
    method: 'GET',
    path: '/cookies#formNonExploded',
    tags: ['Cookie'],
    summary: 'Form (non-exploded)',
    description:
      'Support and handling of cookie parameters with `style: form` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n> Please note that due to browser security restrictions surrounding cookies, cookies only will be sent if the API server URL is the same as where this guide is being served from.',
  }),
  getCookiesFormExploded: oc.route({
    method: 'GET',
    path: '/cookies#formExploded',
    tags: ['Cookie'],
    summary: 'Form (exploded)',
    description:
      'Support and handling of cookie parameters with `style: form` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n> Please note that due to browser security restrictions surrounding cookies, cookies only will be sent if the API server URL is the same as where this guide is being served from.',
  }),
  getAnythingHeaders: oc.route({
    method: 'GET',
    path: '/anything/headers',
    tags: ['Header'],
    summary: 'Standard (no style)',
    description:
      'Support and handling of header parameters without `style` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#parameter-object)',
  }),
  getAnythingHeadersSimple: oc.route({
    method: 'GET',
    path: '/anything/headers/simple',
    tags: ['Header'],
    summary: 'Simple (non-exploded)',
    description:
      'Support and handling of header parameters with `style: simple` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)',
  }),
  postAnythingHeadersSimple: oc.route({
    method: 'POST',
    path: '/anything/headers/simple',
    tags: ['Header'],
    summary: 'Simple (exploded)',
    description:
      'Support and handling of header parameters with `style: simple` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)',
  }),
  getAnythingPathPrimitiveArrayObject: oc
    .route({
      method: 'GET',
      path: '/anything/path/{primitive}/{array}/{object}',
      tags: ['Path'],
      summary: 'Standard (no style)',
      description:
        'Support and handling of path parameters without `style` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#parameter-object)',
    })
    .input(
      v.object({
        primitive: v.string(),
        array: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        object: v.partial(v.object({ name: v.string(), description: v.string() })),
      }),
    ),
  getAnythingPathMatrixPrimitiveArrayObject: oc
    .route({
      method: 'GET',
      path: '/anything/path/matrix/{primitive}/{array}/{object}',
      tags: ['Path'],
      summary: 'Matrix (non-exploded)',
      description:
        'Support and handling of path parameters with `style: matrix` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)',
    })
    .input(
      v.object({
        primitive: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input.replace(/^;[^=]*=?/u, '')
            return text
          }),
          v.string(),
        ),
        array: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input.replace(/^;[^=]*=?/u, '')
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        object: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input.replace(/^;[^=]*=?/u, '')
            return (text === '' ? [] : text.split(',')).reduce<{ [k: string]: string }>(
              (acc, part, i, all) => (i % 2 === 1 ? { ...acc, [all[i - 1] ?? '']: part } : acc),
              {},
            )
          }),
          v.partial(v.object({ name: v.string(), description: v.string() })),
        ),
      }),
    ),
  postAnythingPathMatrixPrimitiveArrayObject: oc
    .route({
      method: 'POST',
      path: '/anything/path/matrix/{primitive}/{array}/{object}',
      tags: ['Path'],
      summary: 'Matrix (exploded)',
      description:
        'Support and handling of path parameters with `style: matrix` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)',
    })
    .input(
      v.object({
        primitive: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input.replace(/^;[^=]*=?/u, '')
            return text
          }),
          v.string(),
        ),
        array: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text
              .split(';')
              .filter((part) => part !== '')
              .map((part) => part.slice(part.indexOf('=') + 1))
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        object: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text
              .split(';')
              .filter((part) => part !== '')
              .reduce<{ [k: string]: string }>((acc, part) => {
                const i = part.indexOf('=')
                return i < 0
                  ? { ...acc, [part]: '' }
                  : { ...acc, [part.slice(0, i)]: part.slice(i + 1) }
              }, {})
          }),
          v.partial(v.object({ name: v.string(), description: v.string() })),
        ),
      }),
    ),
  getAnythingPathLabelPrimitiveArrayObject: oc
    .route({
      method: 'GET',
      path: '/anything/path/label/{primitive}/{array}/{object}',
      tags: ['Path'],
      summary: 'Label (non-exploded)',
      description:
        'Support and handling of path parameters with `style: label` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)',
    })
    .input(
      v.object({
        primitive: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input.replace(/^\./u, '')
            return text
          }),
          v.string(),
        ),
        array: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input.replace(/^\./u, '')
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        object: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input.replace(/^\./u, '')
            return (text === '' ? [] : text.split(',')).reduce<{ [k: string]: string }>(
              (acc, part, i, all) => (i % 2 === 1 ? { ...acc, [all[i - 1] ?? '']: part } : acc),
              {},
            )
          }),
          v.partial(v.object({ name: v.string(), description: v.string() })),
        ),
      }),
    ),
  postAnythingPathLabelPrimitiveArrayObject: oc
    .route({
      method: 'POST',
      path: '/anything/path/label/{primitive}/{array}/{object}',
      tags: ['Path'],
      summary: 'Label (exploded)',
      description:
        'Support and handling of cookie parameters with `style: label` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)',
    })
    .input(
      v.object({
        primitive: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input.replace(/^\./u, '')
            return text
          }),
          v.string(),
        ),
        array: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input.replace(/^\./u, '')
            return text === '' ? [] : text.split('.')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        object: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input.replace(/^\./u, '')
            return (text === '' ? [] : text.split('.')).reduce<{ [k: string]: string }>(
              (acc, part) => {
                const i = part.indexOf('=')
                return i < 0
                  ? { ...acc, [part]: '' }
                  : { ...acc, [part.slice(0, i)]: part.slice(i + 1) }
              },
              {},
            )
          }),
          v.partial(v.object({ name: v.string(), description: v.string() })),
        ),
      }),
    ),
  getAnythingPathSimplePrimitiveArrayObject: oc
    .route({
      method: 'GET',
      path: '/anything/path/simple/{primitive}/{array}/{object}',
      tags: ['Path'],
      summary: 'Simple (non-exploded)',
      description:
        'Support and handling of path parameters with `style: simple` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)',
    })
    .input(
      v.object({
        primitive: v.string(),
        array: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        object: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return (text === '' ? [] : text.split(',')).reduce<{ [k: string]: string }>(
              (acc, part, i, all) => (i % 2 === 1 ? { ...acc, [all[i - 1] ?? '']: part } : acc),
              {},
            )
          }),
          v.partial(v.object({ name: v.string(), description: v.string() })),
        ),
      }),
    ),
  postAnythingPathSimplePrimitiveArrayObject: oc
    .route({
      method: 'POST',
      path: '/anything/path/simple/{primitive}/{array}/{object}',
      tags: ['Path'],
      summary: 'Simple (exploded)',
      description:
        'Support and handling of path parameters with `style: simple` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)',
    })
    .input(
      v.object({
        primitive: v.string(),
        array: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        object: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return (text === '' ? [] : text.split(',')).reduce<{ [k: string]: string }>(
              (acc, part) => {
                const i = part.indexOf('=')
                return i < 0
                  ? { ...acc, [part]: '' }
                  : { ...acc, [part.slice(0, i)]: part.slice(i + 1) }
              },
              {},
            )
          }),
          v.partial(v.object({ name: v.string(), description: v.string() })),
        ),
      }),
    ),
  getAnythingQuery: oc
    .route({
      method: 'GET',
      path: '/anything/query',
      tags: ['Query'],
      summary: 'Standard (no style)',
      description:
        'Support and handling of query parameters without `style` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#parameter-object)',
    })
    .input(
      v.object({
        primitive: v.optional(v.string()),
        array: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        object: v.optional(v.partial(v.object({ name: v.string(), description: v.string() }))),
      }),
    ),
  getAnythingQueryForm: oc
    .route({
      method: 'GET',
      path: '/anything/query/form',
      tags: ['Query'],
      summary: 'Form (non-exploded)',
      description:
        'Support and handling of query parameters with `style: form` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)',
    })
    .input(
      v.object({
        primitive: v.optional(v.string()),
        array: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        object: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return (text === '' ? [] : text.split(',')).reduce<{ [k: string]: string }>(
                (acc, part, i, all) => (i % 2 === 1 ? { ...acc, [all[i - 1] ?? '']: part } : acc),
                {},
              )
            }),
            v.partial(v.object({ name: v.string(), description: v.string() })),
          ),
        ),
      }),
    ),
  postAnythingQueryForm: oc
    .route({
      method: 'POST',
      path: '/anything/query/form',
      tags: ['Query'],
      summary: 'Form (exploded)',
      description:
        'Support and handling of cookie parameters with `style: form` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)',
    })
    .input(
      v.object({
        primitive: v.optional(v.string()),
        array: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        object: v.optional(v.partial(v.object({ name: v.string(), description: v.string() }))),
      }),
    ),
  getAnythingQuerySpaceDelimited: oc
    .route({
      method: 'GET',
      path: '/anything/query/spaceDelimited',
      tags: ['Query'],
      summary: 'spaceDelimited (non-exploded)',
      description:
        'Support and handling of cookie parameters with `style: spaceDelimited` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)',
    })
    .input(
      v.object({
        array: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(' ')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        object: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return (text === '' ? [] : text.split(' ')).reduce<{ [k: string]: string }>(
                (acc, part, i, all) => (i % 2 === 1 ? { ...acc, [all[i - 1] ?? '']: part } : acc),
                {},
              )
            }),
            v.partial(v.object({ name: v.string(), description: v.string() })),
          ),
        ),
      }),
    ),
  getAnythingQueryPipeDelimited: oc
    .route({
      method: 'GET',
      path: '/anything/query/pipeDelimited',
      tags: ['Query'],
      summary: 'pipeDelimited (non-exploded)',
      description:
        'Support and handling of cookie parameters with `style: pipeDelimited` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)',
    })
    .input(
      v.object({
        array: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split('|')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        object: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return (text === '' ? [] : text.split('|')).reduce<{ [k: string]: string }>(
                (acc, part, i, all) => (i % 2 === 1 ? { ...acc, [all[i - 1] ?? '']: part } : acc),
                {},
              )
            }),
            v.partial(v.object({ name: v.string(), description: v.string() })),
          ),
        ),
      }),
    ),
  getAnythingQueryDeepObject: oc
    .route({
      method: 'GET',
      path: '/anything/query/deepObject',
      tags: ['Query'],
      summary: 'deepObject (exploded)',
      description:
        'Support and handling of cookie parameters with `style: deepObject` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)',
    })
    .input(
      v.object({
        object: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.partial(v.object({ name: v.string(), description: v.string() })),
          ),
        ),
      }),
    ),
  postAnythingFormData: oc.route({
    method: 'POST',
    path: '/anything/form-data',
    tags: ['multipart/form-data Encoding'],
    summary: 'Standard (no encoding)',
    description:
      'Support and handling of a `multipart/form-data` request body without `encoding` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)',
  }),
  postAnythingFormDataForm: oc.route({
    method: 'POST',
    path: '/anything/form-data/form',
    tags: ['multipart/form-data Encoding'],
    summary: 'Form (non-exploded)',
    description:
      'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: form` and `explode: false`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)',
  }),
  putAnythingFormDataForm: oc.route({
    method: 'PUT',
    path: '/anything/form-data/form',
    tags: ['multipart/form-data Encoding'],
    summary: 'Form (exploded)',
    description:
      'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: form` and `explode: true`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)',
  }),
  postAnythingFormDataSpaceDelimited: oc.route({
    method: 'POST',
    path: '/anything/form-data/spaceDelimited',
    tags: ['multipart/form-data Encoding'],
    summary: 'spaceDelimited (non-exploded)',
    description:
      'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: spaceDelimited` and `explode: false`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)',
  }),
  postAnythingFormDataPipeDelimited: oc.route({
    method: 'POST',
    path: '/anything/form-data/pipeDelimited',
    tags: ['multipart/form-data Encoding'],
    summary: 'pipeDelimited (non-exploded)',
    description:
      'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: pipeDelimited` and `explode: false`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)',
  }),
  postAnythingFormDataDeepObject: oc.route({
    method: 'POST',
    path: '/anything/form-data/deepObject',
    tags: ['multipart/form-data Encoding'],
    summary: 'deepObject (exploded)',
    description:
      'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: deepObject` and `explode: false`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)',
  }),
}
