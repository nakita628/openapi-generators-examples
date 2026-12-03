import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActivitySchema,
  RepoWritePermissionSchema,
  RepositorySchema,
  TeamSchema,
  TeamVisibilitySchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        can_create_org_repo: z
          .boolean()
          .meta({ description: 'Whether the team can create repositories in the organization' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the team' })
          .exactOptional(),
        includes_all_repositories: z
          .boolean()
          .meta({
            description: 'Whether the team has access to all repositories in the organization',
          })
          .exactOptional(),
        name: z.string(),
        permission: RepoWritePermissionSchema.meta({
          description: 'All units have this permission (read/write/admin)',
        }).exactOptional(),
        units: z
          .array(z.string())
          .meta({
            description:
              'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
            examples: [
              [
                'repo.code',
                'repo.issues',
                'repo.ext_issues',
                'repo.wiki',
                'repo.pulls',
                'repo.releases',
                'repo.projects',
                'repo.ext_wiki',
              ],
            ],
            deprecated: true,
          })
          .exactOptional(),
        units_map: z
          .record(z.string(), z.string())
          .meta({
            examples: [
              {
                'repo.code': 'read',
                'repo.ext_issues': 'none',
                'repo.ext_wiki': 'none',
                'repo.issues': 'write',
                'repo.projects': 'none',
                'repo.pulls': 'owner',
                'repo.releases': 'none',
                'repo.wiki': 'admin',
              },
            ],
          })
          .exactOptional(),
        visibility: TeamVisibilitySchema.meta({
          description:
            'Team visibility within the organization. When omitted, visibility is\nleft unchanged.',
        }).exactOptional(),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsIdActivitiesFeeds: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        date: z.iso.date().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(ActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsIdMembers: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsIdMembersUsername: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        username: z.string(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsIdMembersUsername: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        username: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsIdMembersUsername: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        username: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsIdRepos: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsIdReposOrgRepo: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        org: z.string(),
        repo: z.string(),
      }),
    )
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsIdReposOrgRepo: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        org: z.string(),
        repo: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsIdReposOrgRepo: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        org: z.string(),
        repo: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
