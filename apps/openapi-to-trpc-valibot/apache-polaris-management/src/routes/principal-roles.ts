import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        principalRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    )
    .output(PrincipalRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrincipalRolesPrincipalRoleName: t.procedure
    .input(
      v.object({
        principalRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        currentEntityVersion: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
          ),
        ),
        properties: v.pipe(
          v.nullable(v.record(v.string(), v.string())),
          v.description(
            'If null, the principal role properties remain unchanged. Otherwise this map replaces the current principal role properties, so an empty map clears them.',
          ),
        ),
      }),
    )
    .output(PrincipalRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrincipalRolesPrincipalRoleName: t.procedure
    .input(
      v.object({
        principalRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrincipalRolesPrincipalRoleNamePrincipals: t.procedure
    .input(
      v.object({
        principalRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    )
    .output(PrincipalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName: t.procedure
    .input(
      v.object({
        principalRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        catalogName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    )
    .output(CatalogRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName: t.procedure
    .input(
      v.object({
        principalRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        catalogName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        catalogRole: CatalogRoleSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleName: t.procedure
    .input(
      v.object({
        principalRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        catalogName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        catalogRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
