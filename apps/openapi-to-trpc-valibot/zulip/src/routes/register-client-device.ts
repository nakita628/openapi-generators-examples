import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const registerClientDeviceRouter = t.router({
  postRegisterClientDevice: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.strictObject({
            result: v.optional(v.any()),
            msg: v.optional(v.any()),
            ignored_parameters_unsupported: v.optional(v.any()),
            device_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The ID of the newly registered device.\n'),
            ),
          }),
          v.metadata({ examples: [{ msg: '', device_id: 2, result: 'success' }] }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
