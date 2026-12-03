import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeManagedJobTemplateResponseSchema,
  ListManagedJobTemplatesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const managedJobTemplatesRouter = t.router({
  getManagedJobTemplatesTemplateName: t.procedure
    .input(
      v.object({
        templateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        templateVersion: v.optional(v.pipe(v.string(), v.regex(/^[1-9]+.[0-9]+/))),
      }),
    )
    .output(DescribeManagedJobTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedJobTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          templateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          nextToken: v.string(),
        }),
      ),
    )
    .output(ListManagedJobTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
