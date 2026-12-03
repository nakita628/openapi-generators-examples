import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TreatUnrecognizedResourceTypesAsWarningsSchema } from '../components'

const t = initTRPC.create()

export const ActionGetTemplateSummaryRouter = t.router({
  getActionGetTemplateSummary: t.procedure
    .input(
      v.object({
        TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        StackName: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/,
            ),
            v.minCodePoints(1),
          ),
        ),
        StackSetName: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
            ),
          ),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        TemplateSummaryConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                TreatUnrecognizedResourceTypesAsWarnings: v.intersect([
                  TreatUnrecognizedResourceTypesAsWarningsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If set to <code>True</code>, any unrecognized resource types generate warnings and not an error. Any unrecognized resource types are returned in the <code>Warnings</code> output parameter.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Options for the <code>GetTemplateSummary</code> API action.'),
          ),
        ),
        Action: v.literal('GetTemplateSummary'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTemplateSummary: t.procedure
    .input(v.object({ Action: v.literal('GetTemplateSummary'), Version: v.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
