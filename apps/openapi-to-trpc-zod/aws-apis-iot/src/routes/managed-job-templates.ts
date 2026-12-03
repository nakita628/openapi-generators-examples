import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeManagedJobTemplateResponseSchema,
  ListManagedJobTemplatesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const managedJobTemplatesRouter = t.router({
  getManagedJobTemplatesTemplateName: t.procedure
    .input(
      z.object({
        templateName: z.string().min(1).max(64),
        templateVersion: z
          .string()
          .regex(/^[1-9]+.[0-9]+/)
          .exactOptional(),
      }),
    )
    .output(DescribeManagedJobTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedJobTemplates: t.procedure
    .input(
      z.object({
        templateName: z.string().min(1).max(64).exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListManagedJobTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
