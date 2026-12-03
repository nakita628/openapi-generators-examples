import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TermsOfServiceUserStatusSchema, TermsOfServiceUserStatusesSchema } from '../components'

const t = initTRPC.create()

export const termsOfServiceUserStatusesRouter = t.router({
  getTermsOfServiceUserStatuses: t.procedure
    .input(z.object({ tos_id: z.string(), user_id: z.string().exactOptional() }))
    .output(TermsOfServiceUserStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTermsOfServiceUserStatuses: t.procedure
    .input(
      z.object({
        tos: z
          .object({
            type: z
              .literal('terms_of_service')
              .meta({ description: 'The type of object.', examples: ['terms_of_service'] }),
            id: z
              .string()
              .meta({ description: 'The ID of terms of service.', examples: ['1232132'] }),
          })
          .meta({ description: 'The terms of service to set the status for.' }),
        user: z
          .object({
            type: z
              .literal('user')
              .meta({ description: 'The type of object.', examples: ['user'] }),
            id: z.string().meta({ description: 'The ID of user.', examples: ['3423423'] }),
          })
          .meta({ description: 'The user to set the status for.' }),
        is_accepted: z
          .boolean()
          .meta({ description: 'Whether the user has accepted the terms.', examples: [true] }),
      }),
    )
    .output(TermsOfServiceUserStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTermsOfServiceUserStatusesTermsOfServiceUserStatusId: t.procedure
    .input(
      z.object({
        terms_of_service_user_status_id: z.string(),
        is_accepted: z
          .boolean()
          .meta({ description: 'Whether the user has accepted the terms.', examples: [true] }),
      }),
    )
    .output(TermsOfServiceUserStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
