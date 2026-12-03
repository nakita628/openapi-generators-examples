import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AddonReferenceSchema, AddonSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const addonsRouter = t.router({
  getAddons: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        'include[]': v.optional(v.literal('services')),
        'service_ids[]': v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        filter: v.optional(v.picklist(['full_page_addon', 'incident_show_addon'])),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ addons: v.array(AddonReferenceSchema) })]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddons: t.procedure
    .input(v.object({ addon: AddonSchema }))
    .output(v.object({ addon: AddonReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddonsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ addon: AddonSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAddonsId: t.procedure
    .input(v.object({ id: v.string(), addon: AddonSchema }))
    .output(v.object({ addon: AddonSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddonsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
