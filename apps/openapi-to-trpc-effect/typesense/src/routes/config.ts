import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SuccessStatusSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  postConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'log-slow-requests-time-ms': Schema.Number.check(Schema.isInt()),
        }).annotate({ jsonSchemaExamples: ['{"log-slow-requests-time-ms": 2000}\n'] }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
