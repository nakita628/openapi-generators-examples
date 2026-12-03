import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClientRoleSchema, PaginatedClientRoleListSchema } from '../components'

const t = initTRPC.create()

export const clientRolesRouter = t.router({
  getClientRoles: t.procedure
    .input(
      z.object({
        account: z.string().exactOptional(),
        client: z.string().exactOptional(),
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        cursor: z.int().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        is_active: z.string().exactOptional(),
        is_manager: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
        user: z.string().exactOptional(),
      }),
    )
    .output(PaginatedClientRoleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientRoles: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        account: z.url(),
        client: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        is_active: z
          .boolean()
          .meta({ description: 'Designates whether this Client Role should be treated as active.' })
          .exactOptional(),
        is_manager: z.boolean().exactOptional(),
        phone: z.string().max(128).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        user: z.url(),
      }),
    )
    .output(ClientRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientRolesId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(ClientRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClientRolesId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url(),
        client: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        is_active: z
          .boolean()
          .meta({ description: 'Designates whether this Client Role should be treated as active.' })
          .exactOptional(),
        is_manager: z.boolean().exactOptional(),
        phone: z.string().max(128).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        user: z.url(),
      }),
    )
    .output(ClientRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClientRolesId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url().exactOptional(),
        client: z.url().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        is_active: z
          .boolean()
          .meta({ description: 'Designates whether this Client Role should be treated as active.' })
          .exactOptional(),
        is_manager: z.boolean().exactOptional(),
        phone: z.string().max(128).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user: z.url().exactOptional(),
      }),
    )
    .output(ClientRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientRolesIdNotify: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url(),
        client: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        is_active: z
          .boolean()
          .meta({ description: 'Designates whether this Client Role should be treated as active.' })
          .exactOptional(),
        is_manager: z.boolean().exactOptional(),
        phone: z.string().max(128).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        user: z.url(),
      }),
    )
    .output(ClientRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
