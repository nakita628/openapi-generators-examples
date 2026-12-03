import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NumberLookupRecordSchema } from '../components'

const t = initTRPC.create()

export const numberLookupRouter = t.router({
  getNumberLookupPhoneNumber: t.procedure
    .input(
      z.object({
        phone_number: z.string().meta({ examples: ['+18665552368'] }),
        type: z.enum(['carrier', 'caller-name']).exactOptional(),
      }),
    )
    .output(z.object({ data: NumberLookupRecordSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
