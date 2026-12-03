import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWaveResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteWaveRouter = t.router({
  postDeleteWave: t.procedure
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
    .output(Schema.toStandardSchemaV1(DeleteWaveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
