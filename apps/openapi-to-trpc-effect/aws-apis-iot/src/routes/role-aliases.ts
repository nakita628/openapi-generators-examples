import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateRoleAliasResponseSchema,
  DeleteRoleAliasResponseSchema,
  DescribeRoleAliasResponseSchema,
  ListRoleAliasesResponseSchema,
  TagSchema,
  UpdateRoleAliasResponseSchema,
} from '../components'

const t = initTRPC.create()

export const roleAliasesRouter = t.router({
  getRoleAliasesRoleAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roleAlias: Schema.String.check(
            Schema.isPattern(/[\w=,@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeRoleAliasResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRoleAliasesRoleAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roleAlias: Schema.String.check(
            Schema.isPattern(/[\w=,@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          roleArn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 20, {
                expected: 'a string of at least 20 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The role ARN.' }),
          ),
          credentialDurationSeconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(900),
              Schema.isLessThanOrEqualTo(43200),
            ).annotate({
              description:
                '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateRoleAliasResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleAliasesRoleAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roleAlias: Schema.String.check(
            Schema.isPattern(/[\w=,@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          roleArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: 'The role ARN.' }),
          credentialDurationSeconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(900),
              Schema.isLessThanOrEqualTo(43200),
            ).annotate({
              description:
                '<p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(TagSchema).annotate({
              description:
                '<p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateRoleAliasResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleAliasesRoleAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roleAlias: Schema.String.check(
            Schema.isPattern(/[\w=,@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteRoleAliasResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-Za-z0-9+\/]+={0,2}/),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          isAscendingOrder: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRoleAliasesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
