import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetProfileObjectTypeTemplateResponseSchema,
  ListProfileObjectTypeTemplatesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesTemplateId: t.procedure
    .input(
      z.object({
        TemplateId: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(64),
      }),
    )
    .output(GetProfileObjectTypeTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplates: t.procedure
    .input(
      z.object({
        'next-token': z.string().min(1).max(1024).exactOptional(),
        'max-results': z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListProfileObjectTypeTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
