import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CatalogRoleSchema,
  CatalogRolesSchema,
  CreatePrincipalRoleRequestSchema,
  PrincipalRoleSchema,
  PrincipalRolesSchema,
  PrincipalsSchema,
} from '../components'

const t = initTRPC.create()

export const principalRolesRouter = t.router({
  getPrincipalRoles: t.procedure.output(PrincipalRolesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPrincipalRoles: t.procedure
    .input(CreatePrincipalRoleRequestSchema)
    .output(PrincipalRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrincipalRolesPrincipalRoleName: t.procedure
    .input(
      z.object({
        principalRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    )
    .output(PrincipalRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrincipalRolesPrincipalRoleName: t.procedure
    .input(
      z.object({
        principalRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        currentEntityVersion: z
          .int()
          .meta({
            description:
              'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
          }),
        properties: z
          .record(z.string(), z.string())
          .nullable()
          .meta({
            description:
              'If null, the principal role properties remain unchanged. Otherwise this map replaces the current principal role properties, so an empty map clears them.',
          }),
      }),
    )
    .output(PrincipalRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrincipalRolesPrincipalRoleName: t.procedure
    .input(
      z.object({
        principalRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrincipalRolesPrincipalRoleNamePrincipals: t.procedure
    .input(
      z.object({
        principalRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    )
    .output(PrincipalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName: t.procedure
    .input(
      z.object({
        principalRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    )
    .output(CatalogRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName: t.procedure
    .input(
      z.object({
        principalRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        catalogRole: CatalogRoleSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleName: t.procedure
    .input(
      z.object({
        principalRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        catalogRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
