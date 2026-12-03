import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(SnippetSchema)
    .output(SnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspace: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        role: v.optional(v.picklist(['owner', 'contributor', 'member'])),
      }),
    )
    .output(PaginatedSnippetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnippetsWorkspace: t.procedure
    .input(v.object({ workspace: v.string(), body: SnippetSchema }))
    .output(SnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedId: t.procedure
    .input(v.object({ encoded_id: v.string(), workspace: v.string() }))
    .output(SnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedId: t.procedure
    .input(v.object({ encoded_id: v.string(), workspace: v.string() }))
    .output(SnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedId: t.procedure
    .input(v.object({ encoded_id: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdComments: t.procedure
    .input(v.object({ encoded_id: v.string(), workspace: v.string() }))
    .output(PaginatedSnippetCommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnippetsWorkspaceEncodedIdComments: t.procedure
    .input(v.object({ encoded_id: v.string(), workspace: v.string(), body: SnippetCommentSchema }))
    .output(SnippetCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        encoded_id: v.string(),
        workspace: v.string(),
      }),
    )
    .output(SnippetCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedIdCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        encoded_id: v.string(),
        workspace: v.string(),
        body: SnippetCommentSchema,
      }),
    )
    .output(SnippetCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedIdCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        encoded_id: v.string(),
        workspace: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdCommits: t.procedure
    .input(v.object({ encoded_id: v.string(), workspace: v.string() }))
    .output(PaginatedSnippetCommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdCommitsRevision: t.procedure
    .input(v.object({ encoded_id: v.string(), revision: v.string(), workspace: v.string() }))
    .output(SnippetCommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdFilesPath: t.procedure
    .input(v.object({ encoded_id: v.string(), path: v.string(), workspace: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdWatch: t.procedure
    .input(v.object({ encoded_id: v.string(), workspace: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedIdWatch: t.procedure
    .input(v.object({ encoded_id: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedIdWatch: t.procedure
    .input(v.object({ encoded_id: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdWatchers: t.procedure
    .input(v.object({ encoded_id: v.string(), workspace: v.string() }))
    .output(PaginatedAccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdNodeId: t.procedure
    .input(v.object({ encoded_id: v.string(), node_id: v.string(), workspace: v.string() }))
    .output(SnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedIdNodeId: t.procedure
    .input(v.object({ encoded_id: v.string(), node_id: v.string(), workspace: v.string() }))
    .output(SnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedIdNodeId: t.procedure
    .input(v.object({ encoded_id: v.string(), node_id: v.string(), workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdNodeIdFilesPath: t.procedure
    .input(
      v.object({
        encoded_id: v.string(),
        node_id: v.string(),
        path: v.string(),
        workspace: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdRevisionDiff: t.procedure
    .input(
      v.object({
        encoded_id: v.string(),
        revision: v.string(),
        workspace: v.string(),
        path: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdRevisionPatch: t.procedure
    .input(v.object({ encoded_id: v.string(), revision: v.string(), workspace: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
