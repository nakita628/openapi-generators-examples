import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AddonReferenceSchema, AddonSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const addonsRouter = t.router({
  getAddons: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        'include[]': z.literal('services').exactOptional(),
        'service_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        filter: z.enum(['full_page_addon', 'incident_show_addon']).exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ addons: z.array(AddonReferenceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddons: t.procedure
    .input(z.object({ addon: AddonSchema }))
    .output(z.object({ addon: AddonReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddonsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ addon: AddonSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAddonsId: t.procedure
    .input(z.object({ id: z.string(), addon: AddonSchema }))
    .output(z.object({ addon: AddonSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddonsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
