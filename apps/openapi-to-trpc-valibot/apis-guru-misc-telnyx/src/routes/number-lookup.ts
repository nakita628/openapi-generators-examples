import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NumberLookupRecordSchema } from '../components'

const t = initTRPC.create()

export const numberLookupRouter = t.router({
  getNumberLookupPhoneNumber: t.procedure
    .input(
      v.object({
        phone_number: v.pipe(v.string(), v.metadata({ examples: ['+18665552368'] })),
        type: v.optional(v.picklist(['carrier', 'caller-name'])),
      }),
    )
    .output(v.partial(v.object({ data: NumberLookupRecordSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
