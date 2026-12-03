import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        type: z.array(z.union([z.literal(1), z.literal(2), z.literal(3)])),
        edge: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(PortainerCustomTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomTemplatesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PortainerCustomTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        ComposeFilePathInRepository: z
          .string()
          .default('docker-compose.yml')
          .meta({
            description: 'Path to the Stack file inside the Git repository',
            examples: ['docker-compose.yml'],
          })
          .exactOptional(),
        Description: z
          .string()
          .meta({
            description: 'Description of the template',
            examples: ['High performance web server'],
          }),
        EdgeTemplate: z
          .boolean()
          .meta({
            description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
            examples: [false],
          })
          .exactOptional(),
        FileContent: z.string().meta({ description: 'Content of stack file' }),
        IsComposeFormat: z
          .boolean()
          .meta({
            description:
              'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
            examples: [false],
          })
          .exactOptional(),
        Logo: z
          .string()
          .meta({
            description: "URL of the template's logo",
            examples: ['https://portainer.io/img/logo.svg'],
          })
          .exactOptional(),
        Note: z
          .string()
          .meta({
            description: 'A note that will be displayed in the UI. Supports HTML content',
            examples: ['This is my <b>custom</b> template'],
          })
          .exactOptional(),
        Platform: PortainerCustomTemplatePlatformSchema.meta({
          description:
            "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
          examples: [1],
        }).exactOptional(),
        RepositoryAuthentication: z
          .boolean()
          .meta({
            description:
              'Deprecated: use SourceID instead. Use authentication to clone the Git repository.',
            examples: [true],
          })
          .exactOptional(),
        RepositoryPassword: z
          .string()
          .meta({
            description:
              'Deprecated: use SourceID instead. Password used in basic authentication or token used in token authentication. Required when RepositoryAuthentication is true.',
            examples: ['myGitPassword'],
          })
          .exactOptional(),
        RepositoryReferenceName: z
          .string()
          .meta({
            description: 'Reference name of a Git repository hosting the Stack file',
            examples: ['refs/heads/master'],
          })
          .exactOptional(),
        RepositoryURL: z
          .string()
          .meta({
            description:
              'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
            examples: ['https://github.com/openfaas/faas'],
          })
          .exactOptional(),
        RepositoryUsername: z
          .string()
          .meta({
            description:
              'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
            examples: ['myGitUsername'],
          })
          .exactOptional(),
        SourceID: z
          .int()
          .meta({
            description:
              'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
            examples: [1],
          })
          .exactOptional(),
        TLSSkipVerify: z
          .boolean()
          .meta({
            description:
              'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
            examples: [false],
          })
          .exactOptional(),
        Title: z.string().meta({ description: 'Title of the template', examples: ['Nginx'] }),
        Type: PortainerStackTypeSchema.meta({
          description: 'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)',
          examples: [1],
        }),
        Variables: z
          .array(PortainerCustomTemplateVariableDefinitionSchema)
          .meta({ description: 'Definitions of variables in the stack file' })
          .exactOptional(),
      }),
    )
    .output(PortainerCustomTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomTemplatesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustomTemplatesIdFile: t.procedure
    .input(z.object({ id: z.int() }))
    .output(CustomtemplatesFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomTemplatesIdGitFetch: t.procedure
    .input(z.object({ id: z.int() }))
    .output(CustomtemplatesFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomTemplatesCreateFile: t.procedure.output(PortainerCustomTemplateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCustomTemplatesCreateRepository: t.procedure
    .input(CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema)
    .output(PortainerCustomTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomTemplatesCreateString: t.procedure
    .input(CustomtemplatesCustomTemplateFromFileContentPayloadSchema)
    .output(PortainerCustomTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
