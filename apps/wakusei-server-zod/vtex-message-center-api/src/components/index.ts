import * as z from 'zod'

export const _200OKSchema = z.looseObject({
  dkimKeys: z.array(z.any()).nullable().exactOptional(),
  status: z.enum(['emailNotFound', 'emailNotVerified', 'created']),
})

export type _200OKSchema = z.infer<typeof _200OKSchema>

export const _401UnauthorizedSchema = z.looseObject({
  status: z.literal(401),
  title: z.literal('Unauthorized'),
  traceId: z.string().regex(/^00-[0-9a-f]{32}-[0-9a-f]{16}-00$/),
  type: z.literal('https://tools.ietf.org/html/rfc7235#section-3.1'),
})

export type _401UnauthorizedSchema = z.infer<typeof _401UnauthorizedSchema>
