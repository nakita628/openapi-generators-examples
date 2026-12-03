import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const deviceRouter = t.router({
  getDeviceDeviceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDeviceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
