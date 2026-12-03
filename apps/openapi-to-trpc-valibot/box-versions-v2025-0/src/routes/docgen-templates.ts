import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DocGenTagsSchema,
  DocGenTemplateBaseSchema,
  DocGenTemplateCreateRequestSchema,
  DocGenTemplateSchema,
  DocGenTemplatesSchema,
} from '../components'

const t = initTRPC.create()

export const docgenTemplatesRouter = t.router({
  getDocgenTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    )
    .output(DocGenTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocgenTemplates: t.procedure
    .input(DocGenTemplateCreateRequestSchema)
    .output(DocGenTemplateBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocgenTemplatesTemplateId: t.procedure
    .input(v.object({ template_id: v.string() }))
    .output(DocGenTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocgenTemplatesTemplateId: t.procedure
    .input(v.object({ template_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocgenTemplatesTemplateIdTags: t.procedure
    .input(
      v.object({
        template_id: v.string(),
        template_version_id: v.optional(v.string()),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(DocGenTagsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
