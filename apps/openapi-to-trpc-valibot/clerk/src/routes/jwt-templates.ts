import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeletedObjectSchema, JWTTemplateSchema } from '../components'

const t = initTRPC.create()

export const jwtTemplatesRouter = t.router({
  getJwtTemplates: t.procedure
    .input(
      v.object({
        paginated: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(v.array(JWTTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJwtTemplates: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('JWT template name')),
        claims: v.pipe(v.object({}), v.description('JWT template claims in JSON format')),
        lifetime: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
            v.description('JWT lifetime'),
          ),
        ),
        allowed_clock_skew: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300))),
            v.description('JWT allowed clock skew'),
          ),
        ),
        custom_signing_key: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a custom signing key/algorithm is also provided for this template',
            ),
          ),
        ),
        signing_algorithm: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            ),
          ),
        ),
        signing_key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            ),
          ),
        ),
      }),
    )
    .output(JWTTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJwtTemplatesTemplateId: t.procedure
    .input(v.object({ template_id: v.string() }))
    .output(JWTTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJwtTemplatesTemplateId: t.procedure
    .input(v.object({ template_id: v.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchJwtTemplatesTemplateId: t.procedure
    .input(
      v.object({
        template_id: v.string(),
        name: v.pipe(v.string(), v.description('JWT template name')),
        claims: v.pipe(v.object({}), v.description('JWT template claims in JSON format')),
        lifetime: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
            v.description('JWT lifetime'),
          ),
        ),
        allowed_clock_skew: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300))),
            v.description('JWT allowed clock skew'),
          ),
        ),
        custom_signing_key: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a custom signing key/algorithm is also provided for this template',
            ),
          ),
        ),
        signing_algorithm: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            ),
          ),
        ),
        signing_key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            ),
          ),
        ),
      }),
    )
    .output(JWTTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
