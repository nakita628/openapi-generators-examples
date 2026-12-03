import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        type: v.array(v.union([v.literal(1), v.literal(2), v.literal(3)])),
        edge: v.optional(v.boolean()),
      }),
    )
    .output(v.array(PortainerCustomTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PortainerCustomTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        ComposeFilePathInRepository: v.pipe(
          v.optional(v.string(), 'docker-compose.yml'),
          v.description('Path to the Stack file inside the Git repository'),
          v.metadata({ examples: ['docker-compose.yml'] }),
        ),
        Description: v.pipe(
          v.string(),
          v.description('Description of the template'),
          v.metadata({ examples: ['High performance web server'] }),
        ),
        EdgeTemplate: v.optional(
          v.pipe(
            v.boolean(),
            v.description('EdgeTemplate indicates if this template purpose for Edge Stack'),
            v.metadata({ examples: [false] }),
          ),
        ),
        FileContent: v.pipe(v.string(), v.description('Content of stack file')),
        IsComposeFormat: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        Logo: v.optional(
          v.pipe(
            v.string(),
            v.description("URL of the template's logo"),
            v.metadata({ examples: ['https://portainer.io/img/logo.svg'] }),
          ),
        ),
        Note: v.optional(
          v.pipe(
            v.string(),
            v.description('A note that will be displayed in the UI. Supports HTML content'),
            v.metadata({ examples: ['This is my <b>custom</b> template'] }),
          ),
        ),
        Platform: v.optional(
          v.pipe(
            PortainerCustomTemplatePlatformSchema,
            v.description(
              "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        RepositoryAuthentication: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Deprecated: use SourceID instead. Use authentication to clone the Git repository.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        RepositoryPassword: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated: use SourceID instead. Password used in basic authentication or token used in token authentication. Required when RepositoryAuthentication is true.',
            ),
            v.metadata({ examples: ['myGitPassword'] }),
          ),
        ),
        RepositoryReferenceName: v.optional(
          v.pipe(
            v.string(),
            v.description('Reference name of a Git repository hosting the Stack file'),
            v.metadata({ examples: ['refs/heads/master'] }),
          ),
        ),
        RepositoryURL: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
            ),
            v.metadata({ examples: ['https://github.com/openfaas/faas'] }),
          ),
        ),
        RepositoryUsername: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
            ),
            v.metadata({ examples: ['myGitUsername'] }),
          ),
        ),
        SourceID: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        TLSSkipVerify: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        Title: v.pipe(
          v.string(),
          v.description('Title of the template'),
          v.metadata({ examples: ['Nginx'] }),
        ),
        Type: v.pipe(
          PortainerStackTypeSchema,
          v.description('Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)'),
          v.metadata({ examples: [1] }),
        ),
        Variables: v.optional(
          v.pipe(
            v.array(PortainerCustomTemplateVariableDefinitionSchema),
            v.description('Definitions of variables in the stack file'),
          ),
        ),
      }),
    )
    .output(PortainerCustomTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomTemplatesIdFile: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(CustomtemplatesFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomTemplatesIdGitFetch: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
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
