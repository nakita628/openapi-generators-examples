import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApiResponseSuccessSchema,
  WkHtmlToPdfHtmlToPdfRequestSchema,
  WkHtmlToPdfUrlToPdfRequestSchema,
} from '../components'

const t = initTRPC.create()

export const wkhtmltopdfRouter = t.router({
  postWkhtmltopdfHtml: t.procedure
    .input(WkHtmlToPdfHtmlToPdfRequestSchema)
    .output(ApiResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWkhtmltopdfUrl: t.procedure
    .input(z.object({ url: z.string(), output: z.string().exactOptional() }))
    .output(ApiResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWkhtmltopdfUrl: t.procedure
    .input(WkHtmlToPdfUrlToPdfRequestSchema)
    .output(ApiResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
