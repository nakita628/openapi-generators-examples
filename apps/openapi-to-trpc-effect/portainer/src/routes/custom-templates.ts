import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CustomtemplatesCustomTemplateFromFileContentPayloadSchema,
  CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema,
  CustomtemplatesFileResponseSchema,
  PortainerCustomTemplatePlatformSchema,
  PortainerCustomTemplateSchema,
  PortainerCustomTemplateVariableDefinitionSchema,
  PortainerStackTypeSchema,
} from '../components'

const t = initTRPC.create()

export const customTemplatesRouter = t.router({
  getCustomTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Array(Schema.Literals([1, 2, 3])),
          edge: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PortainerCustomTemplateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PortainerCustomTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          ComposeFilePathInRepository: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('docker-compose.yml')),
          ).annotate({
            description: 'Path to the Stack file inside the Git repository',
            jsonSchemaExamples: ['docker-compose.yml'],
          }),
          Description: Schema.String.annotate({
            description: 'Description of the template',
            jsonSchemaExamples: ['High performance web server'],
          }),
          EdgeTemplate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
              jsonSchemaExamples: [false],
            }),
          ),
          FileContent: Schema.String.annotate({ description: 'Content of stack file' }),
          IsComposeFormat: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
              jsonSchemaExamples: [false],
            }),
          ),
          Logo: Schema.optionalKey(
            Schema.String.annotate({
              description: "URL of the template's logo",
              jsonSchemaExamples: ['https://portainer.io/img/logo.svg'],
            }),
          ),
          Note: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A note that will be displayed in the UI. Supports HTML content',
              jsonSchemaExamples: ['This is my <b>custom</b> template'],
            }),
          ),
          Platform: Schema.optionalKey(
            PortainerCustomTemplatePlatformSchema.annotate({
              description:
                "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
              jsonSchemaExamples: [1],
            }),
          ),
          RepositoryAuthentication: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated: use SourceID instead. Use authentication to clone the Git repository.',
              jsonSchemaExamples: [true],
            }),
          ),
          RepositoryPassword: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. Password used in basic authentication or token used in token authentication. Required when RepositoryAuthentication is true.',
              jsonSchemaExamples: ['myGitPassword'],
            }),
          ),
          RepositoryReferenceName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Reference name of a Git repository hosting the Stack file',
              jsonSchemaExamples: ['refs/heads/master'],
            }),
          ),
          RepositoryURL: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
              jsonSchemaExamples: ['https://github.com/openfaas/faas'],
            }),
          ),
          RepositoryUsername: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
              jsonSchemaExamples: ['myGitUsername'],
            }),
          ),
          SourceID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
              jsonSchemaExamples: [1],
            }),
          ),
          TLSSkipVerify: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
              jsonSchemaExamples: [false],
            }),
          ),
          Title: Schema.String.annotate({
            description: 'Title of the template',
            jsonSchemaExamples: ['Nginx'],
          }),
          Type: PortainerStackTypeSchema.annotate({
            description: 'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)',
            jsonSchemaExamples: [1],
          }),
          Variables: Schema.optionalKey(
            Schema.Array(PortainerCustomTemplateVariableDefinitionSchema).annotate({
              description: 'Definitions of variables in the stack file',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerCustomTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomTemplatesIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(CustomtemplatesFileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomTemplatesIdGitFetch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(CustomtemplatesFileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomTemplatesCreateFile: t.procedure
    .output(Schema.toStandardSchemaV1(PortainerCustomTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomTemplatesCreateRepository: t.procedure
    .input(Schema.toStandardSchemaV1(CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema))
    .output(Schema.toStandardSchemaV1(PortainerCustomTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomTemplatesCreateString: t.procedure
    .input(Schema.toStandardSchemaV1(CustomtemplatesCustomTemplateFromFileContentPayloadSchema))
    .output(Schema.toStandardSchemaV1(PortainerCustomTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
