import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BlocklistSchema, SelfLinkSchema, ServerTimestampSchema } from '../components'

const t = initTRPC.create()

export const blocklistsRouter = t.router({
  getBlocklists: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          sort: v.array(v.string()),
          filter: v.string(),
          q: v.string(),
        }),
      ),
    )
    .output(v.array(BlocklistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBlocklists: t.procedure
    .input(BlocklistSchema)
    .output(BlocklistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocklistsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(BlocklistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBlocklistsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('The blocklist created time.')),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The blocklist expiration time.'),
          ),
        ),
        type: v.pipe(
          v.picklist([
            'payment-card',
            'bank-account',
            'customer-id',
            'email',
            'email-domain',
            'ip-address',
            'country',
            'fingerprint',
            'bin',
            'address',
          ]),
          v.description('The blocklist type.'),
        ),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('The blocklist updated time.')),
        ),
        value: v.pipe(v.string(), v.description('The blocklist value.')),
      }),
    )
    .output(BlocklistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlocklistsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
