import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TreatUnrecognizedResourceTypesAsWarningsSchema } from '../components'

const t = initTRPC.create()

export const ActionGetTemplateSummaryRouter = t.router({
  getActionGetTemplateSummary: t.procedure
    .input(
      z.object({
        TemplateBody: z.string().min(1).exactOptional(),
        TemplateURL: z.string().min(1).max(1024).exactOptional(),
        StackName: z
          .string()
          .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .min(1)
          .exactOptional(),
        StackSetName: z
          .string()
          .regex(
            /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
          )
          .exactOptional(),
        CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
        TemplateSummaryConfig: z
          .object({
            TreatUnrecognizedResourceTypesAsWarnings: z
              .intersection(
                TreatUnrecognizedResourceTypesAsWarningsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If set to <code>True</code>, any unrecognized resource types generate warnings and not an error. Any unrecognized resource types are returned in the <code>Warnings</code> output parameter.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Options for the <code>GetTemplateSummary</code> API action.' })
          .exactOptional(),
        Action: z.literal('GetTemplateSummary'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTemplateSummary: t.procedure
    .input(z.object({ Action: z.literal('GetTemplateSummary'), Version: z.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
