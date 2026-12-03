import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeletedObjectSchema, JWTTemplateSchema } from '../components'

const t = initTRPC.create()

export const jwtTemplatesRouter = t.router({
  getJwtTemplates: t.procedure
    .input(
      z.object({
        paginated: z.boolean().exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(z.array(JWTTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJwtTemplates: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'JWT template name' }),
        claims: z.object({}).meta({ description: 'JWT template claims in JSON format' }),
        lifetime: z
          .int()
          .min(30)
          .max(315360000)
          .nullable()
          .meta({ description: 'JWT lifetime' })
          .exactOptional(),
        allowed_clock_skew: z
          .int()
          .min(0)
          .max(300)
          .nullable()
          .meta({ description: 'JWT allowed clock skew' })
          .exactOptional(),
        custom_signing_key: z
          .boolean()
          .meta({
            description:
              'Whether a custom signing key/algorithm is also provided for this template',
          })
          .exactOptional(),
        signing_algorithm: z
          .string()
          .nullable()
          .meta({
            description:
              'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
          })
          .exactOptional(),
        signing_key: z
          .string()
          .nullable()
          .meta({
            description:
              'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
          })
          .exactOptional(),
      }),
    )
    .output(JWTTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJwtTemplatesTemplateId: t.procedure
    .input(z.object({ template_id: z.string() }))
    .output(JWTTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJwtTemplatesTemplateId: t.procedure
    .input(z.object({ template_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchJwtTemplatesTemplateId: t.procedure
    .input(
      z.object({
        template_id: z.string(),
        name: z.string().meta({ description: 'JWT template name' }),
        claims: z.object({}).meta({ description: 'JWT template claims in JSON format' }),
        lifetime: z
          .int()
          .min(30)
          .max(315360000)
          .nullable()
          .meta({ description: 'JWT lifetime' })
          .exactOptional(),
        allowed_clock_skew: z
          .int()
          .min(0)
          .max(300)
          .nullable()
          .meta({ description: 'JWT allowed clock skew' })
          .exactOptional(),
        custom_signing_key: z
          .boolean()
          .meta({
            description:
              'Whether a custom signing key/algorithm is also provided for this template',
          })
          .exactOptional(),
        signing_algorithm: z
          .string()
          .nullable()
          .meta({
            description:
              'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
          })
          .exactOptional(),
        signing_key: z
          .string()
          .nullable()
          .meta({
            description:
              'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
          })
          .exactOptional(),
      }),
    )
    .output(JWTTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
