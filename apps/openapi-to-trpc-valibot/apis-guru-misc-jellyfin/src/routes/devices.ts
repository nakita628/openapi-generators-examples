import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeviceInfoQueryResultSchema, DeviceInfoSchema, DeviceOptionsSchema } from '../components'

const t = initTRPC.create()

export const DevicesRouter = t.router({
  getDevices: t.procedure
    .input(
      v.partial(
        v.object({
          supportsSync: v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether [supports synchronize].'),
          ),
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Gets or sets the user identifier.'),
          ),
        }),
      ),
    )
    .output(DeviceInfoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevices: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Device Id.')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesInfo: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Device Id.')) }))
    .output(DeviceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesOptions: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Device Id.')) }))
    .output(DeviceOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesOptions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('Device Id.')),
        CustomName: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
