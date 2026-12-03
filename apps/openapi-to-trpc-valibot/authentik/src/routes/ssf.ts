import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DeliveryMethodEnumSchema,
  PaginatedSSFStreamListSchema,
  SSFStreamSchema,
} from '../components'

const t = initTRPC.create()

export const ssfRouter = t.router({
  getSsfStreams: t.procedure
    .input(
      v.partial(
        v.object({
          delivery_method: DeliveryMethodEnumSchema,
          endpoint_url: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          provider: v.pipe(v.number(), v.integer()),
          search: v.string(),
        }),
      ),
    )
    .output(PaginatedSSFStreamListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsfStreamsUuid: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SSFStreamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSsfStreamsUuid: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
