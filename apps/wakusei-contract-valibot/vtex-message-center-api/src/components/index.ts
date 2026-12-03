import * as v from 'valibot'

export const _200OKSchema = v.looseObject({
  dkimKeys: v.optional(v.nullable(v.array(v.any()))),
  status: v.picklist(['emailNotFound', 'emailNotVerified', 'created']),
})

export type _200OKSchema = v.InferOutput<typeof _200OKSchema>

export const _401UnauthorizedSchema = v.looseObject({
  status: v.literal(401),
  title: v.literal('Unauthorized'),
  traceId: v.pipe(v.string(), v.regex(/^00-[0-9a-f]{32}-[0-9a-f]{16}-00$/)),
  type: v.literal('https://tools.ietf.org/html/rfc7235#section-3.1'),
})

export type _401UnauthorizedSchema = v.InferOutput<typeof _401UnauthorizedSchema>
