import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MetadataSchema,
  TransactionalTemplateSchema,
  TransactionalTemplateVersionOutputSchema,
  TransactionalTemplatesTemplateLeanSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(
      v.object({
        generations: v.optional(v.picklist(['legacy', 'dynamic', 'legacy,dynamic']), 'legacy'),
        page_size: v.pipe(v.number(), v.minValue(1), v.maxValue(200)),
        page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          _metadata: MetadataSchema,
          result: v.pipe(v.array(TransactionalTemplatesTemplateLeanSchema), v.description('')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(
      v.pipe(
        v.object({
          generation: v.pipe(
            v.optional(v.picklist(['legacy', 'dynamic']), 'legacy'),
            v.description('Defines whether the template supports dynamic replacement.'),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The name for the new transactional template.'),
          ),
        }),
        v.metadata({ examples: [{ generation: 'dynamic', name: 'example_name' }] }),
      ),
    )
    .output(TransactionalTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateId: t.procedure
    .input(v.object({ template_id: v.string() }))
    .output(TransactionalTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateId: t.procedure
    .input(
      v.object({
        template_id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The name for the new transactional template.'),
          ),
        ),
      }),
    )
    .output(TransactionalTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateId: t.procedure
    .input(v.object({ template_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTemplatesTemplateId: t.procedure
    .input(
      v.object({
        template_id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The name of the transactional template.'),
          ),
        ),
      }),
    )
    .output(TransactionalTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdVersions: t.procedure
    .input(
      v.object({
        template_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        active: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description(
              'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
            ),
          ),
        ),
        editor: v.optional(
          v.pipe(v.picklist(['code', 'design']), v.description('The editor used in the UI.')),
        ),
        generate_plain_content: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          ),
        ),
        html_content: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1048576)),
            v.description('The HTML content of the version. Maximum of 1048576 bytes allowed.'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('Name of the transactional template version.'),
        ),
        plain_content: v.pipe(
          v.optional(
            v.pipe(v.string(), v.maxCodePoints(1048576)),
            '<generated from html_content if left empty>',
          ),
          v.description(
            'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
          ),
        ),
        subject: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Subject of the new transactional template version.'),
        ),
        test_data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
            ),
          ),
        ),
      }),
    )
    .output(TransactionalTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIdVersionsVersionId: t.procedure
    .input(
      v.object({
        template_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TransactionalTemplateVersionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateIdVersionsVersionId: t.procedure
    .input(
      v.object({
        template_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTemplatesTemplateIdVersionsVersionId: t.procedure
    .input(
      v.object({
        template_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        active: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description(
              'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
            ),
          ),
        ),
        editor: v.optional(
          v.pipe(v.picklist(['code', 'design']), v.description('The editor used in the UI.')),
        ),
        generate_plain_content: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          ),
        ),
        html_content: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1048576)),
            v.description('The HTML content of the version. Maximum of 1048576 bytes allowed.'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('Name of the transactional template version.'),
        ),
        plain_content: v.pipe(
          v.optional(
            v.pipe(v.string(), v.maxCodePoints(1048576)),
            '<generated from html_content if left empty>',
          ),
          v.description(
            'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
          ),
        ),
        subject: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Subject of the new transactional template version.'),
        ),
        test_data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
            ),
          ),
        ),
      }),
    )
    .output(TransactionalTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdVersionsVersionIdActivate: t.procedure
    .input(
      v.object({
        template_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TransactionalTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
