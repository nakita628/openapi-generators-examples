import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CatalogRoleSchema,
  CatalogRolesSchema,
  CatalogSchema,
  CatalogsSchema,
  CreateCatalogRequestSchema,
  GrantResourceSchema,
  GrantResourcesSchema,
  PrincipalRolesSchema,
  StorageConfigInfoSchema,
} from '../components'

const t = initTRPC.create()

export const catalogsRouter = t.router({
  getCatalogs: t.procedure.output(CatalogsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCatalogs: t.procedure
    .input(CreateCatalogRequestSchema)
    .output(CatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogName: t.procedure
    .input(
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    )
    .output(CatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCatalogsCatalogName: t.procedure
    .input(
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        currentEntityVersion: z
          .int()
          .meta({
            description:
              'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
          })
          .exactOptional(),
        properties: z
          .record(z.string(), z.string())
          .nullable()
          .meta({
            description:
              'If omitted or null, the catalog properties remain unchanged. Otherwise this map replaces the current catalog properties, so an empty map clears them.',
          })
          .exactOptional(),
        storageConfigInfo: StorageConfigInfoSchema.exactOptional(),
      }),
    )
    .output(CatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsCatalogName: t.procedure
    .input(
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogNameCatalogRoles: t.procedure
    .input(
      z.object({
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
  postCatalogsCatalogNameCatalogRoles: t.procedure
    .input(
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        catalogRole: CatalogRoleSchema,
      }),
    )
    .output(CatalogRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogNameCatalogRolesCatalogRoleName: t.procedure
    .input(
      z.object({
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
    .output(CatalogRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCatalogsCatalogNameCatalogRolesCatalogRoleName: t.procedure
    .input(
      z.object({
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
              'If null, the catalog role properties remain unchanged. Otherwise this map replaces the current catalog role properties, so an empty map clears them.',
          }),
      }),
    )
    .output(CatalogRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsCatalogNameCatalogRolesCatalogRoleName: t.procedure
    .input(
      z.object({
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
  getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRoles: t.procedure
    .input(
      z.object({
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
    .output(PrincipalRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants: t.procedure
    .input(
      z.object({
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
    .output(GrantResourcesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants: t.procedure
    .input(
      z.object({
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
        grant: GrantResourceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants: t.procedure
    .input(
      z.object({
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
        cascade: z.boolean().default(false).exactOptional(),
        grant: GrantResourceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
