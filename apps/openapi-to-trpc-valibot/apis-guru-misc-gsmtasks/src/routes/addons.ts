import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AddonSchema, PaginatedAddonListSchema } from '../components'

const t = initTRPC.create()

export const addonsRouter = t.router({
  getAddons: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.number(), v.integer()),
          format: v.picklist(['json', 'xlsx']),
          page_size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedAddonListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddonsId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
