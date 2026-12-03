import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListDevicesForWirelessDeviceImportTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const wirelessDeviceImportTaskIdRouter = t.router({
  getWirelessDeviceImportTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(250),
            ).annotate({
              description: 'The maximum number of results to return in this operation.',
            }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['INITIALIZED', 'PENDING', 'ONBOARDED', 'FAILED']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDevicesForWirelessDeviceImportTaskResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
