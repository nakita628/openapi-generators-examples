import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          generations: Schema.Literals(['legacy', 'dynamic', 'legacy,dynamic']).pipe(
            Schema.withDecodingDefault(Effect.succeed('legacy')),
          ),
          page_size: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _metadata: Schema.optionalKey(MetadataSchema),
          result: Schema.optionalKey(
            Schema.Array(TransactionalTemplatesTemplateLeanSchema).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          generation: Schema.Literals(['legacy', 'dynamic'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('legacy')))
            .annotate({
              description: 'Defines whether the template supports dynamic replacement.',
            }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The name for the new transactional template.' }),
        }).annotate({ jsonSchemaExamples: [{ generation: 'dynamic', name: 'example_name' }] }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionalTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransactionalTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'The name for the new transactional template.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionalTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'The name of the transactional template.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionalTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(Schema.isUUID()),
          active: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({
              description:
                'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
            }),
          ),
          editor: Schema.optionalKey(
            Schema.Literals(['code', 'design']).annotate({
              description: 'The editor used in the UI.',
            }),
          ),
          generate_plain_content: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          }),
          html_content: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1048576, {
                expected: 'a string of at most 1048576 characters',
              }),
            ).annotate({
              description: 'The HTML content of the version. Maximum of 1048576 bytes allowed.',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'Name of the transactional template version.' }),
          plain_content: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1048576, {
              expected: 'a string of at most 1048576 characters',
            }),
          )
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed('<generated from html_content if left empty>'),
              ),
            )
            .annotate({
              description:
                'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
            }),
          subject: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Subject of the new transactional template version.' }),
          test_data: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionalTemplateVersionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(Schema.isUUID()),
          version_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionalTemplateVersionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(Schema.isUUID()),
          version_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTemplatesTemplateIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(Schema.isUUID()),
          version_id: Schema.String.check(Schema.isUUID()),
          active: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({
              description:
                'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
            }),
          ),
          editor: Schema.optionalKey(
            Schema.Literals(['code', 'design']).annotate({
              description: 'The editor used in the UI.',
            }),
          ),
          generate_plain_content: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          }),
          html_content: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1048576, {
                expected: 'a string of at most 1048576 characters',
              }),
            ).annotate({
              description: 'The HTML content of the version. Maximum of 1048576 bytes allowed.',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'Name of the transactional template version.' }),
          plain_content: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1048576, {
              expected: 'a string of at most 1048576 characters',
            }),
          )
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed('<generated from html_content if left empty>'),
              ),
            )
            .annotate({
              description:
                'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
            }),
          subject: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Subject of the new transactional template version.' }),
          test_data: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionalTemplateVersionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdVersionsVersionIdActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(Schema.isUUID()),
          version_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionalTemplateVersionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
