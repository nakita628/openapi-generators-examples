import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DirectiveNewSchema, DirectiveSchema } from '../components'

const t = initTRPC.create()

export const directivesRouter = t.router({
  getDirectives: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('listDirectives'), v.description('The id of the action')),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDirectives: t.procedure
    .input(DirectiveNewSchema)
    .output(
      v.object({
        action: v.pipe(v.literal('createDirective'), v.description('The id of the action')),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectivesDirectiveId: t.procedure
    .input(
      v.object({
        directiveId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('directiveDetails'), v.description('The id of the action')),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectivesDirectiveId: t.procedure
    .input(
      v.object({
        directiveId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Human readable name of the directive'),
            v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Is the directive enabled'),
            v.metadata({ examples: [true] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Directive id'),
            v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
          ),
        ),
        longDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the technique (rendered as markdown)'),
            v.metadata({
              examples: [
                '# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)',
              ],
            }),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.object({}),
            v.description('Directive parameters (depends on the source technique)'),
            v.metadata({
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
                                {
                                  var: { name: 'FILE_AND_FOLDER_MANAGEMENT_RECURSIVE', value: '1' },
                                },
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
            }),
          ),
        ),
        policyMode: v.optional(
          v.pipe(
            v.picklist(['enforce', 'audit']),
            v.description('Policy mode of the directive'),
            v.metadata({ examples: ['audit'] }),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
            v.description('Directive priority. `0` has highest priority.'),
            v.metadata({ examples: [5] }),
          ),
        ),
        shortDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('One line directive description'),
            v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
          ),
        ),
        system: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true it is an internal Rudder directive'),
            v.metadata({ examples: [false] }),
          ),
        ),
        tags: v.optional(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('Value of the `name` key'),
                    v.metadata({ examples: ['value'] }),
                  ),
                }),
              ),
              v.metadata({ examples: [{ customer: 'MyCompany' }] }),
            ),
          ),
        ),
        techniqueName: v.optional(
          v.pipe(
            v.string(),
            v.description('Directive id'),
            v.metadata({ examples: ['userManagement'] }),
          ),
        ),
        techniqueVersion: v.optional(
          v.pipe(v.string(), v.description('Directive id'), v.metadata({ examples: ['8.0'] })),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateDirective'), v.description('The id of the action')),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDirectivesDirectiveId: t.procedure
    .input(
      v.object({
        directiveId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('deleteDirective'), v.description('The id of the action')),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectivesDirectiveIdCheck: t.procedure
    .input(
      v.object({
        directiveId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Human readable name of the directive'),
            v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Is the directive enabled'),
            v.metadata({ examples: [true] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Directive id'),
            v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
          ),
        ),
        longDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the technique (rendered as markdown)'),
            v.metadata({
              examples: [
                '# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)',
              ],
            }),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.object({}),
            v.description('Directive parameters (depends on the source technique)'),
            v.metadata({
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
                                {
                                  var: { name: 'FILE_AND_FOLDER_MANAGEMENT_RECURSIVE', value: '1' },
                                },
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
            }),
          ),
        ),
        policyMode: v.optional(
          v.pipe(
            v.picklist(['enforce', 'audit']),
            v.description('Policy mode of the directive'),
            v.metadata({ examples: ['audit'] }),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
            v.description('Directive priority. `0` has highest priority.'),
            v.metadata({ examples: [5] }),
          ),
        ),
        shortDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('One line directive description'),
            v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
          ),
        ),
        system: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true it is an internal Rudder directive'),
            v.metadata({ examples: [false] }),
          ),
        ),
        tags: v.optional(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('Value of the `name` key'),
                    v.metadata({ examples: ['value'] }),
                  ),
                }),
              ),
              v.metadata({ examples: [{ customer: 'MyCompany' }] }),
            ),
          ),
        ),
        techniqueName: v.optional(
          v.pipe(
            v.string(),
            v.description('Directive id'),
            v.metadata({ examples: ['userManagement'] }),
          ),
        ),
        techniqueVersion: v.optional(
          v.pipe(v.string(), v.description('Directive id'), v.metadata({ examples: ['8.0'] })),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('checkDirective'), v.description('The id of the action')),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
