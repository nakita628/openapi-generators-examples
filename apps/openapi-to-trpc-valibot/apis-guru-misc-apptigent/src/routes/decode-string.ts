import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const DecodeStringRouter = t.router({
  postDecodeString: t.procedure
    .input(
      v.pipe(
        v.object({
          source: v.pipe(v.string(), v.description('Encoded string variable or text value')),
        }),
        v.metadata({ examples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
      ),
    )
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
