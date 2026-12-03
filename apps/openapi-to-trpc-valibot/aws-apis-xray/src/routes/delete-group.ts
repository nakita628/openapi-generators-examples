import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteGroupResultSchema } from '../components'

const t = initTRPC.create()

export const DeleteGroupRouter = t.router({
  postDeleteGroup: t.procedure
    .input(
      v.partial(
        v.object({
          GroupName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description('The case-sensitive name of the group.'),
          ),
          GroupARN: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
            v.description('The ARN of the group that was generated on creation.'),
          ),
        }),
      ),
    )
    .output(DeleteGroupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
