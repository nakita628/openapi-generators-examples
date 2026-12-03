import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserIdSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsersInitiatePasswordResetUserIdFirstTimeReset: t.procedure
    .input(v.object({ userId: UserIdSchema, firstTimeReset: v.picklist(['0', '1']) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.pipe(v.string(), v.metadata({ examples: ['New credentials sent.'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTotpDeleteUserId: t.procedure
    .input(v.object({ userId: UserIdSchema }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['User TOTP deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['User TOTP deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/users/totp_delete/1'] })),
          id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
