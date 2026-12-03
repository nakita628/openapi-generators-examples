import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  PaginatedAccountsSchema,
  PaginatedSnippetCommentsSchema,
  PaginatedSnippetCommitSchema,
  PaginatedSnippetsSchema,
  SnippetCommentSchema,
  SnippetCommitSchema,
  SnippetSchema,
} from '../components'

const t = initTRPC.create()

export const snippetsRouter = t.router({
  postSnippets: t.procedure
    .input(Schema.toStandardSchemaV1(SnippetSchema))
    .output(Schema.toStandardSchemaV1(SnippetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          role: Schema.optionalKey(Schema.Literals(['owner', 'contributor', 'member'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSnippetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnippetsWorkspace: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, body: SnippetSchema })),
    )
    .output(Schema.toStandardSchemaV1(SnippetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnippetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnippetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSnippetCommentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnippetsWorkspaceEncodedIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          workspace: Schema.String,
          body: SnippetCommentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnippetCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          encoded_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnippetCommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          encoded_id: Schema.String,
          workspace: Schema.String,
          body: SnippetCommentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnippetCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          encoded_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdCommits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSnippetCommitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdCommitsRevision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          revision: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnippetCommitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdFilesPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, path: Schema.String, workspace: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedIdWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedIdWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdWatchers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAccountsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          node_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnippetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedIdNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          node_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnippetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedIdNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          node_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdNodeIdFilesPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          node_id: Schema.String,
          path: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdRevisionDiff: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          revision: Schema.String,
          workspace: Schema.String,
          path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdRevisionPatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          revision: Schema.String,
          workspace: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
