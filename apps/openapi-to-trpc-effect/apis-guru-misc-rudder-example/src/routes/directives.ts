import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DirectiveNewSchema, DirectiveSchema } from '../components'

const t = initTRPC.create()

export const directivesRouter = t.router({
  getDirectives: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listDirectives').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDirectives: t.procedure
    .input(Schema.toStandardSchemaV1(DirectiveNewSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('createDirective').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectivesDirectiveId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directiveId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('directiveDetails').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectivesDirectiveId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directiveId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human readable name of the directive',
              jsonSchemaExamples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Is the directive enabled',
              jsonSchemaExamples: [true],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Directive id',
              jsonSchemaExamples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
            }),
          ),
          longDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the technique (rendered as markdown)',
              jsonSchemaExamples: [
                '# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)',
              ],
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Directive parameters (depends on the source technique)',
              jsonSchemaExamples: [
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
          policyMode: Schema.optionalKey(
            Schema.Literals(['enforce', 'audit']).annotate({
              description: 'Policy mode of the directive',
              jsonSchemaExamples: ['audit'],
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10),
            ).annotate({
              description: 'Directive priority. `0` has highest priority.',
              jsonSchemaExamples: [5],
            }),
          ),
          shortDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'One line directive description',
              jsonSchemaExamples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
            }),
          ),
          system: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true it is an internal Rudder directive',
              jsonSchemaExamples: [false],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Value of the `name` key',
                    jsonSchemaExamples: ['value'],
                  }),
                ),
              }).annotate({ jsonSchemaExamples: [{ customer: 'MyCompany' }] }),
            ),
          ),
          techniqueName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Directive id',
              jsonSchemaExamples: ['userManagement'],
            }),
          ),
          techniqueVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'Directive id', jsonSchemaExamples: ['8.0'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('updateDirective').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDirectivesDirectiveId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directiveId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('deleteDirective').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectivesDirectiveIdCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directiveId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human readable name of the directive',
              jsonSchemaExamples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Is the directive enabled',
              jsonSchemaExamples: [true],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Directive id',
              jsonSchemaExamples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
            }),
          ),
          longDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the technique (rendered as markdown)',
              jsonSchemaExamples: [
                '# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)',
              ],
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Directive parameters (depends on the source technique)',
              jsonSchemaExamples: [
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
          policyMode: Schema.optionalKey(
            Schema.Literals(['enforce', 'audit']).annotate({
              description: 'Policy mode of the directive',
              jsonSchemaExamples: ['audit'],
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10),
            ).annotate({
              description: 'Directive priority. `0` has highest priority.',
              jsonSchemaExamples: [5],
            }),
          ),
          shortDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'One line directive description',
              jsonSchemaExamples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
            }),
          ),
          system: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true it is an internal Rudder directive',
              jsonSchemaExamples: [false],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Value of the `name` key',
                    jsonSchemaExamples: ['value'],
                  }),
                ),
              }).annotate({ jsonSchemaExamples: [{ customer: 'MyCompany' }] }),
            ),
          ),
          techniqueName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Directive id',
              jsonSchemaExamples: ['userManagement'],
            }),
          ),
          techniqueVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'Directive id', jsonSchemaExamples: ['8.0'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('checkDirective').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
