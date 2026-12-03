import { Schema } from 'effect'

export const _200OKSchema = Schema.Struct({
  dkimKeys: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
  status: Schema.Literals(['emailNotFound', 'emailNotVerified', 'created']),
})

export type _200OKSchema = Schema.Schema.Type<typeof _200OKSchema>

export const _401UnauthorizedSchema = Schema.Struct({
  status: Schema.Literal(401),
  title: Schema.Literal('Unauthorized'),
  traceId: Schema.String.check(Schema.isPattern(/^00-[0-9a-f]{32}-[0-9a-f]{16}-00$/)),
  type: Schema.Literal('https://tools.ietf.org/html/rfc7235#section-3.1'),
})

export type _401UnauthorizedSchema = Schema.Schema.Type<typeof _401UnauthorizedSchema>
