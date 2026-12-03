import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TaskSchema, TermsOfServiceSchema, TermsOfServicesSchema } from '../components'

const t = initTRPC.create()

export const termsOfServicesRouter = t.router({
  getTermsOfServices: t.procedure
    .input(z.object({ tos_type: z.enum(['external', 'managed']).exactOptional() }))
    .output(TermsOfServicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTermsOfServices: t.procedure
    .input(
      z.object({
        status: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'Whether this terms of service is active.', examples: ['enabled'] }),
        text: z
          .string()
          .meta({
            description:
              'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
            examples: ['By collaborating on this file you are accepting...'],
          }),
        tos_type: z
          .enum(['external', 'managed'])
          .meta({
            description: 'The type of user to set the terms of\nservice for.',
            examples: ['managed'],
          })
          .exactOptional(),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTermsOfServicesTermsOfServiceId: t.procedure
    .input(z.object({ terms_of_service_id: z.string() }))
    .output(TermsOfServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTermsOfServicesTermsOfServiceId: t.procedure
    .input(
      z.object({
        terms_of_service_id: z.string(),
        status: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'Whether this terms of service is active.', examples: ['enabled'] }),
        text: z
          .string()
          .meta({
            description:
              'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
            examples: ['By collaborating on this file you are accepting...'],
          }),
      }),
    )
    .output(TermsOfServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
