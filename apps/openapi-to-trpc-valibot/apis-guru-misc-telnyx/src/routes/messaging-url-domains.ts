import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MessagingUrlDomainSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const messagingUrlDomainsRouter = t.router({
  getMessagingUrlDomains: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(MessagingUrlDomainSchema), meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
