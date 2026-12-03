import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WaveSchema } from '../components'

const t = initTRPC.create()

export const UpdateWaveRouter = t.router({
  postUpdateWave: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[^\x00]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 600, {
                expected: 'a string of at most 600 characters',
              }),
            ).annotate({ description: 'Wave description.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[^\s\x00]( *[^\s\x00])*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Wave name.' }),
          ),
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
