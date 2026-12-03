import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        workspace: z.string(),
        role: z.enum(['owner', 'contributor', 'member']).exactOptional(),
      }),
    )
    .output(PaginatedSnippetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnippetsWorkspace: t.procedure
    .input(z.object({ workspace: z.string(), body: SnippetSchema }))
    .output(SnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedId: t.procedure
    .input(z.object({ encoded_id: z.string(), workspace: z.string() }))
    .output(SnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedId: t.procedure
    .input(z.object({ encoded_id: z.string(), workspace: z.string() }))
    .output(SnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedId: t.procedure
    .input(z.object({ encoded_id: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdComments: t.procedure
    .input(z.object({ encoded_id: z.string(), workspace: z.string() }))
    .output(PaginatedSnippetCommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnippetsWorkspaceEncodedIdComments: t.procedure
    .input(z.object({ encoded_id: z.string(), workspace: z.string(), body: SnippetCommentSchema }))
    .output(SnippetCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        encoded_id: z.string(),
        workspace: z.string(),
      }),
    )
    .output(SnippetCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedIdCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        encoded_id: z.string(),
        workspace: z.string(),
        body: SnippetCommentSchema,
      }),
    )
    .output(SnippetCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedIdCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        encoded_id: z.string(),
        workspace: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdCommits: t.procedure
    .input(z.object({ encoded_id: z.string(), workspace: z.string() }))
    .output(PaginatedSnippetCommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdCommitsRevision: t.procedure
    .input(z.object({ encoded_id: z.string(), revision: z.string(), workspace: z.string() }))
    .output(SnippetCommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdFilesPath: t.procedure
    .input(z.object({ encoded_id: z.string(), path: z.string(), workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdWatch: t.procedure
    .input(z.object({ encoded_id: z.string(), workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedIdWatch: t.procedure
    .input(z.object({ encoded_id: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedIdWatch: t.procedure
    .input(z.object({ encoded_id: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdWatchers: t.procedure
    .input(z.object({ encoded_id: z.string(), workspace: z.string() }))
    .output(PaginatedAccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdNodeId: t.procedure
    .input(z.object({ encoded_id: z.string(), node_id: z.string(), workspace: z.string() }))
    .output(SnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedIdNodeId: t.procedure
    .input(z.object({ encoded_id: z.string(), node_id: z.string(), workspace: z.string() }))
    .output(SnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedIdNodeId: t.procedure
    .input(z.object({ encoded_id: z.string(), node_id: z.string(), workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdNodeIdFilesPath: t.procedure
    .input(
      z.object({
        encoded_id: z.string(),
        node_id: z.string(),
        path: z.string(),
        workspace: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdRevisionDiff: t.procedure
    .input(
      z.object({
        encoded_id: z.string(),
        revision: z.string(),
        workspace: z.string(),
        path: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdRevisionPatch: t.procedure
    .input(z.object({ encoded_id: z.string(), revision: z.string(), workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
