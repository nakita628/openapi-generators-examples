import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LinksSchema, NetworkSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const networksRouter = t.router({
  getNetworks: t.procedure
    .input(
      v.partial(
        v.object({
          'ids[]': v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          'page[number]': v.pipe(v.number(), v.integer(), v.minValue(1)),
          'page[size]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          q: v.string(),
          ad_rep_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ad_deal_status: v.array(
            v.picklist(['active', 'inactive', 'pending_active', 'pending_inactive']),
          ),
          sort: v.array(v.picklist(['created_at', 'name', 'updated_at'])),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(NetworkSchema), links: LinksSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NetworkSchema, links: ResourceLinkSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
