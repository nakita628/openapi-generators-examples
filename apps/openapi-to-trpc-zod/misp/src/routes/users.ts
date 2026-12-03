import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserIdSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsersInitiatePasswordResetUserIdFirstTimeReset: t.procedure
    .input(z.object({ userId: UserIdSchema, firstTimeReset: z.enum(['0', '1']) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z
          .string()
          .meta({ examples: ['New credentials sent.'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTotpDeleteUserId: t.procedure
    .input(z.object({ userId: UserIdSchema }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['User TOTP deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['User TOTP deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/users/totp_delete/1'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
