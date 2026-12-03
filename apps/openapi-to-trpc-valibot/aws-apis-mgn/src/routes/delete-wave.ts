import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteWaveResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteWaveRouter = t.router({
  postDeleteWave: t.procedure
    .input(
      v.object({
        waveID: v.pipe(
          v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
          v.description('Wave ID.'),
        ),
      }),
    )
    .output(DeleteWaveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
