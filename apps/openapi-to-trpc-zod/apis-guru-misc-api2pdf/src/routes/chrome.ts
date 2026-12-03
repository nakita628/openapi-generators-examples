import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApiResponseSuccessSchema,
  ChromeHtmlToPdfRequestSchema,
  ChromeUrlToPdfRequestSchema,
} from '../components'

const t = initTRPC.create()

export const chromeRouter = t.router({
  postChromeHtml: t.procedure
    .input(ChromeHtmlToPdfRequestSchema)
    .output(ApiResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChromeUrl: t.procedure
    .input(z.object({ url: z.string(), output: z.string().exactOptional() }))
    .output(ApiResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChromeUrl: t.procedure
    .input(ChromeUrlToPdfRequestSchema)
    .output(ApiResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
