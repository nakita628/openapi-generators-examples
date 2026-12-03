import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WaveSchema } from '../components'

const t = initTRPC.create()

export const UnarchiveWaveRouter = t.router({
  postUnarchiveWave: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          waveID: Schema.String.check(
            Schema.isPattern(/^wave-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 22, {
              expected: 'a string of 22 characters',
            }),
          ).annotate({ description: 'Wave ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WaveSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
