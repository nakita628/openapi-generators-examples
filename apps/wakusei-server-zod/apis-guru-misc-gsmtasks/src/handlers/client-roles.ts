import { os } from '@orpc/server'
import * as z from 'zod'

export const getClientRoles = os
  .route({ method: 'GET', path: '/client_roles/', tags: ['client_roles'] })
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
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      is_active: z.string().exactOptional(),
      is_manager: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClientRoles = os
  .route({ method: 'POST', path: '/client_roles/', tags: ['client_roles'], successStatus: 201 })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClientRolesId = os
  .route({ method: 'GET', path: '/client_roles/{id}/', tags: ['client_roles'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClientRolesId = os
  .route({ method: 'PUT', path: '/client_roles/{id}/', tags: ['client_roles'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchClientRolesId = os
  .route({ method: 'PATCH', path: '/client_roles/{id}/', tags: ['client_roles'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClientRolesIdNotify = os
  .route({ method: 'POST', path: '/client_roles/{id}/notify/', tags: ['client_roles'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
