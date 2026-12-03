import { type } from 'arktype'

export const _200OKSchema = type({
  'dkimKeys?': 'unknown[] | null',
  status: "'emailNotFound' | 'emailNotVerified' | 'created'",
  '+': 'delete',
})

export type _200OKSchema = typeof _200OKSchema.infer

export const _401UnauthorizedSchema = type({
  status: '401',
  title: "'Unauthorized'",
  traceId: type('string').and(/^00-[0-9a-f]{32}-[0-9a-f]{16}-00$/),
  type: "'https://tools.ietf.org/html/rfc7235#section-3.1'",
  '+': 'delete',
})

export type _401UnauthorizedSchema = typeof _401UnauthorizedSchema.infer
