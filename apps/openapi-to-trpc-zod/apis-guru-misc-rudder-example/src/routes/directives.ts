import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DirectiveNewSchema, DirectiveSchema } from '../components'

const t = initTRPC.create()

export const directivesRouter = t.router({
  getDirectives: t.procedure
    .output(
      z.object({
        action: z.literal('listDirectives').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDirectives: t.procedure
    .input(DirectiveNewSchema)
    .output(
      z.object({
        action: z.literal('createDirective').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectivesDirectiveId: t.procedure
    .input(
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('directiveDetails').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectivesDirectiveId: t.procedure
    .input(
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        displayName: z
          .string()
          .meta({
            description: 'Human readable name of the directive',
            examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Is the directive enabled', examples: [true] })
          .exactOptional(),
        id: z
          .uuid()
          .meta({ description: 'Directive id', examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] })
          .exactOptional(),
        longDescription: z
          .string()
          .meta({
            description: 'Description of the technique (rendered as markdown)',
            examples: ['# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)'],
          })
          .exactOptional(),
        parameters: z
          .object({})
          .meta({
            description: 'Directive parameters (depends on the source technique)',
            examples: [
              {
                name: 'sections',
                sections: [
                  {
                    section: {
                      name: 'File to manage',
                      sections: [
                        {
                          section: {
                            name: 'File',
                            vars: [
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_PATH',
                                  value: '/root/test',
                                },
                              },
                            ],
                          },
                        },
                        {
                          section: {
                            name: 'File cleaning options',
                            vars: [
                              { var: { name: 'FILE_AND_FOLDER_DELETION_DAYS', value: '0' } },
                              { var: { name: 'FILE_AND_FOLDER_DELETION_OPTION', value: 'none' } },
                              { var: { name: 'FILE_AND_FOLDER_DELETION_PATTERN', value: '.*' } },
                            ],
                          },
                        },
                        {
                          section: {
                            name: 'Permissions',
                            vars: [
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_CHECK_PERMISSIONS',
                                  value: 'false',
                                },
                              },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_GROUP', value: '' } },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_OWNER', value: '' } },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_PERM', value: '000' } },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_RECURSIVE', value: '1' } },
                            ],
                          },
                        },
                        {
                          section: {
                            name: 'Post-modification hook',
                            vars: [
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_COMMAND',
                                  value: '',
                                },
                              },
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_RUN',
                                  value: 'false',
                                },
                              },
                            ],
                          },
                        },
                      ],
                      vars: [
                        { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_ACTION', value: 'copy' } },
                        {
                          var: {
                            name: 'FILE_AND_FOLDER_MANAGEMENT_SOURCE',
                            value: '/vagrant/node.sh',
                          },
                        },
                        {
                          var: {
                            name: 'FILE_AND_FOLDER_MANAGEMENT_SYMLINK_ENFORCE',
                            value: 'false',
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            ],
          })
          .exactOptional(),
        policyMode: z
          .enum(['enforce', 'audit'])
          .meta({ description: 'Policy mode of the directive', examples: ['audit'] })
          .exactOptional(),
        priority: z
          .int()
          .min(0)
          .max(10)
          .meta({ description: 'Directive priority. `0` has highest priority.', examples: [5] })
          .exactOptional(),
        shortDescription: z
          .string()
          .meta({
            description: 'One line directive description',
            examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
          })
          .exactOptional(),
        system: z
          .boolean()
          .meta({ description: 'If true it is an internal Rudder directive', examples: [false] })
          .exactOptional(),
        tags: z
          .array(
            z
              .object({
                name: z
                  .string()
                  .meta({ description: 'Value of the `name` key', examples: ['value'] })
                  .exactOptional(),
              })
              .meta({ examples: [{ customer: 'MyCompany' }] }),
          )
          .exactOptional(),
        techniqueName: z
          .string()
          .meta({ description: 'Directive id', examples: ['userManagement'] })
          .exactOptional(),
        techniqueVersion: z
          .string()
          .meta({ description: 'Directive id', examples: ['8.0'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('updateDirective').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDirectivesDirectiveId: t.procedure
    .input(
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('deleteDirective').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectivesDirectiveIdCheck: t.procedure
    .input(
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        displayName: z
          .string()
          .meta({
            description: 'Human readable name of the directive',
            examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Is the directive enabled', examples: [true] })
          .exactOptional(),
        id: z
          .uuid()
          .meta({ description: 'Directive id', examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] })
          .exactOptional(),
        longDescription: z
          .string()
          .meta({
            description: 'Description of the technique (rendered as markdown)',
            examples: ['# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)'],
          })
          .exactOptional(),
        parameters: z
          .object({})
          .meta({
            description: 'Directive parameters (depends on the source technique)',
            examples: [
              {
                name: 'sections',
                sections: [
                  {
                    section: {
                      name: 'File to manage',
                      sections: [
                        {
                          section: {
                            name: 'File',
                            vars: [
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_PATH',
                                  value: '/root/test',
                                },
                              },
                            ],
                          },
                        },
                        {
                          section: {
                            name: 'File cleaning options',
                            vars: [
                              { var: { name: 'FILE_AND_FOLDER_DELETION_DAYS', value: '0' } },
                              { var: { name: 'FILE_AND_FOLDER_DELETION_OPTION', value: 'none' } },
                              { var: { name: 'FILE_AND_FOLDER_DELETION_PATTERN', value: '.*' } },
                            ],
                          },
                        },
                        {
                          section: {
                            name: 'Permissions',
                            vars: [
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_CHECK_PERMISSIONS',
                                  value: 'false',
                                },
                              },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_GROUP', value: '' } },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_OWNER', value: '' } },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_PERM', value: '000' } },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_RECURSIVE', value: '1' } },
                            ],
                          },
                        },
                        {
                          section: {
                            name: 'Post-modification hook',
                            vars: [
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_COMMAND',
                                  value: '',
                                },
                              },
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_RUN',
                                  value: 'false',
                                },
                              },
                            ],
                          },
                        },
                      ],
                      vars: [
                        { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_ACTION', value: 'copy' } },
                        {
                          var: {
                            name: 'FILE_AND_FOLDER_MANAGEMENT_SOURCE',
                            value: '/vagrant/node.sh',
                          },
                        },
                        {
                          var: {
                            name: 'FILE_AND_FOLDER_MANAGEMENT_SYMLINK_ENFORCE',
                            value: 'false',
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            ],
          })
          .exactOptional(),
        policyMode: z
          .enum(['enforce', 'audit'])
          .meta({ description: 'Policy mode of the directive', examples: ['audit'] })
          .exactOptional(),
        priority: z
          .int()
          .min(0)
          .max(10)
          .meta({ description: 'Directive priority. `0` has highest priority.', examples: [5] })
          .exactOptional(),
        shortDescription: z
          .string()
          .meta({
            description: 'One line directive description',
            examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
          })
          .exactOptional(),
        system: z
          .boolean()
          .meta({ description: 'If true it is an internal Rudder directive', examples: [false] })
          .exactOptional(),
        tags: z
          .array(
            z
              .object({
                name: z
                  .string()
                  .meta({ description: 'Value of the `name` key', examples: ['value'] })
                  .exactOptional(),
              })
              .meta({ examples: [{ customer: 'MyCompany' }] }),
          )
          .exactOptional(),
        techniqueName: z
          .string()
          .meta({ description: 'Directive id', examples: ['userManagement'] })
          .exactOptional(),
        techniqueVersion: z
          .string()
          .meta({ description: 'Directive id', examples: ['8.0'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('checkDirective').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
